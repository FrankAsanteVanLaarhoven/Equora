package app.equora.local;
import android.Manifest;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import android.os.Bundle;
import android.speech.*;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Base64;
import java.net.NetworkInterface;
import java.net.InetAddress;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;
import java.util.UUID;
import com.getcapacitor.*;
import com.getcapacitor.annotation.*;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;

@CapacitorPlugin(name="DeviceTools",permissions={@Permission(alias="mic",strings={Manifest.permission.RECORD_AUDIO})})
public class DeviceTools extends Plugin {
 private SpeechRecognizer mic;
 private PluginCall listenCall;
 private TextToSpeech speaker;
 private boolean speakerReady;
 private PluginCall speechCall;
 private String speechText;
 private String utteranceId;
 @PluginMethod public void hmrcTelemetry(PluginCall call){
  try {
   var prefs=getContext().getSharedPreferences("equora_audit",0);
   String deviceId=prefs.getString("device_id",null);
   if(deviceId==null){deviceId=UUID.randomUUID().toString();prefs.edit().putString("device_id",deviceId).apply();}
   java.util.TreeSet<String> addresses=new java.util.TreeSet<>();
   var interfaces=NetworkInterface.getNetworkInterfaces();
   while(interfaces!=null && interfaces.hasMoreElements()){
    var network=interfaces.nextElement();
    if(!network.isUp() || network.isLoopback()) continue;
    var ips=network.getInetAddresses();
    while(ips.hasMoreElements()){
     InetAddress address=ips.nextElement();
     if(!address.isLoopbackAddress() && !address.isLinkLocalAddress()) addresses.add(address.getHostAddress().split("%",2)[0]);
    }
   }
   var stamp=new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",Locale.ROOT);stamp.setTimeZone(TimeZone.getTimeZone("UTC"));
   JSArray list=new JSArray();for(String ip:addresses)list.put(ip);
   JSObject out=new JSObject();out.put("deviceId",deviceId);out.put("localIps",list);out.put("localIpsTimestamp",stamp.format(new Date()));
   out.put("osFamily","Android");out.put("osVersion",Build.VERSION.RELEASE);out.put("manufacturer",Build.MANUFACTURER);out.put("model",Build.MODEL);
   call.resolve(out);
  }catch(Exception e){call.reject("Could not collect required HMRC device audit data.");}
 }

 @PluginMethod public void readText(PluginCall call){
  try {
   byte[] raw=Base64.decode(call.getString("body",""),Base64.DEFAULT);
   BitmapFactory.Options opts=new BitmapFactory.Options();
   opts.inSampleSize=1;opts.inJustDecodeBounds=true;
   BitmapFactory.decodeByteArray(raw,0,raw.length,opts);
   while(Math.max(opts.outWidth,opts.outHeight)/opts.inSampleSize>2400) opts.inSampleSize*=2;
   opts.inJustDecodeBounds=false;
   Bitmap bitmap=BitmapFactory.decodeByteArray(raw,0,raw.length,opts);
   if(bitmap==null){call.reject("Image could not be decoded");return;}
   var engine=TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
   engine.process(InputImage.fromBitmap(bitmap,0)).addOnSuccessListener(t->{
    JSObject out=new JSObject();out.put("text",t.getText());call.resolve(out);
   }).addOnFailureListener(e->call.reject("Unable to read the image")).addOnCompleteListener(t->engine.close());
  }catch(Exception e){call.reject("Invalid image");}
 }
 @PluginMethod public void listen(PluginCall call){
  if(listenCall!=null){call.reject("Already listening");return;}
  listenCall=call;
  if(getPermissionState("mic")!=PermissionState.GRANTED){requestPermissionForAlias("mic",call,"allowed");return;}
  allowed(call);
 }
 @PermissionCallback private void allowed(PluginCall call){
  if(listenCall!=call)return;
  if(getPermissionState("mic")!=PermissionState.GRANTED){listenCall=null;call.reject("Microphone permission required");return;}
  getActivity().runOnUiThread(()->{
   if(Build.VERSION.SDK_INT<31 || !SpeechRecognizer.isOnDeviceRecognitionAvailable(getContext())){
    call.reject("Offline recognition unavailable. Use keyboard input.");return;
   }
   if(mic!=null){call.reject("Already listening");return;}
   try {
    mic=SpeechRecognizer.createOnDeviceSpeechRecognizer(getContext());
    listenCall=call;
    mic.setRecognitionListener(new RecognitionListener(){
     public void onReadyForSpeech(Bundle b){} public void onBeginningOfSpeech(){} public void onRmsChanged(float v){}
     public void onBufferReceived(byte[] b){} public void onEndOfSpeech(){} public void onPartialResults(Bundle b){} public void onEvent(int i,Bundle b){}
     public void onError(int i){if(listenCall!=call)return;listenCall=null;dispose();call.reject("Offline speech unavailable ("+i+")");}
     public void onResults(Bundle b){
      if(listenCall!=call)return;listenCall=null;var words=b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);dispose();
      if(words==null||words.isEmpty()){call.reject("No speech detected");return;}
      JSObject out=new JSObject();out.put("text",words.get(0));call.resolve(out);
     }
    });
    Intent req=new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
    req.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
    req.putExtra(RecognizerIntent.EXTRA_LANGUAGE,"en-GB");
    req.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE,true);
    mic.startListening(req);
   } catch(Exception e){dispose();call.reject("Speech unavailable");}
  });
 }
 @PluginMethod public void stopListening(PluginCall call){
  getActivity().runOnUiThread(()->{
   PluginCall active=listenCall;listenCall=null;dispose();
   if(active!=null)active.reject("Listening stopped");
   call.resolve();
  });
 }
 @PluginMethod public void greet(PluginCall call){
  String text=call.getString("text","");
  if(text.isBlank()||text.length()>180){call.reject("Voice reply is unavailable.");return;}
  getActivity().runOnUiThread(()->{
   if(speechCall!=null){call.reject("A voice reply is already active.");return;}
   speechCall=call;speechText=text;
   if(speaker==null){
    speaker=new TextToSpeech(getContext(),status->getActivity().runOnUiThread(()->{
     if(status!=TextToSpeech.SUCCESS){finishSpeech(null,"Speech output unavailable.");return;}
     speakerReady=true;
     speaker.setLanguage(Locale.UK);
     speaker.setOnUtteranceProgressListener(new UtteranceProgressListener(){
      @Override public void onStart(String id){}
      @Override public void onDone(String id){getActivity().runOnUiThread(()->finishSpeech(id,null));}
      @Override public void onError(String id){getActivity().runOnUiThread(()->finishSpeech(id,"Speech output unavailable."));}
      @Override public void onError(String id,int errorCode){getActivity().runOnUiThread(()->finishSpeech(id,"Speech output unavailable."));}
     });
     speakPending();
    }));
   }else if(speakerReady)speakPending();
  });
 }
 private void speakPending(){
  if(speechCall==null||speaker==null||!speakerReady)return;
  var availableVoices=speaker.getVoices();
  var voice=availableVoices==null?null:availableVoices.stream()
   .filter(v->!v.isNetworkConnectionRequired()&&"en".equals(v.getLocale().getLanguage()))
   .sorted((a,b)->Boolean.compare(!Locale.UK.equals(a.getLocale()),!Locale.UK.equals(b.getLocale())))
   .findFirst().orElse(null);
  if(voice==null){finishSpeech(null,"Install an offline English voice in device settings.");return;}
  speaker.setVoice(voice);
  utteranceId=UUID.randomUUID().toString();
  if(speaker.speak(speechText,TextToSpeech.QUEUE_FLUSH,null,utteranceId)==TextToSpeech.ERROR)
   finishSpeech(utteranceId,"Speech output unavailable.");
 }
 private void finishSpeech(String id,String error){
  if(speechCall==null||(id!=null&&utteranceId!=null&&!id.equals(utteranceId)))return;
  PluginCall active=speechCall;speechCall=null;speechText=null;utteranceId=null;
  if(error==null)active.resolve();else active.reject(error);
 }
 @PluginMethod public void stopGreeting(PluginCall call){
  getActivity().runOnUiThread(()->{
   if(speaker!=null)speaker.stop();
   finishSpeech(null,null);
   call.resolve();
  });
 }
 private void dispose(){if(mic!=null){mic.destroy();mic=null;}}
 @Override protected void handleOnDestroy(){
  dispose();
  if(speaker!=null){speaker.stop();speaker.shutdown();speaker=null;}
  if(speechCall!=null){speechCall.reject("Speech stopped.");speechCall=null;}
 }
}
