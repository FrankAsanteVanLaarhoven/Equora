package app.equora.local;
import android.app.*;
import android.os.Build;
import android.telecom.Call;
import android.telecom.CallScreeningService;
import android.telecom.Connection;

public class GuardService extends CallScreeningService {
 @Override public void onScreenCall(Call.Details call){
  if(Build.VERSION.SDK_INT<29||call.getCallDirection()!=Call.Details.DIRECTION_INCOMING)return;
  String decision="allow";
  try{
   String n=call.getHandle()==null?"":GuardPolicy.key(call.getHandle().getSchemeSpecificPart());
   boolean failed=Build.VERSION.SDK_INT>=30 && call.getCallerNumberVerificationStatus()==Connection.VERIFICATION_STATUS_FAILED;
   String mode=n.isEmpty()?"":getSharedPreferences("guard",MODE_PRIVATE).getString(n,"");
   decision=GuardPolicy.decide(mode,failed);
  }catch(RuntimeException ignored){ /* Allow calls on lookup failure. */ }
  boolean block=decision.equals("block");
  respondToCall(call,new CallResponse.Builder().setDisallowCall(block).setRejectCall(block).build());
  if(!decision.equals("warn"))return;
  try{
   NotificationManager nm=getSystemService(NotificationManager.class);
   if(!nm.areNotificationsEnabled())return;
   nm.createNotificationChannel(new NotificationChannel("guard","Call warnings",NotificationManager.IMPORTANCE_HIGH));
   PendingIntent open=PendingIntent.getActivity(this,51,getPackageManager().getLaunchIntentForPackage(getPackageName()),PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
   nm.notify(51,new Notification.Builder(this,"guard").setSmallIcon(android.R.drawable.ic_dialog_alert)
    .setContentTitle("Equora • Check this caller")
    .setContentText("Consider voicemail. Never share codes or move money.")
    .setVisibility(Notification.VISIBILITY_PRIVATE).setContentIntent(open).setTimeoutAfter(30000).setAutoCancel(true).build());
  }catch(RuntimeException ignored){ /* A notification must never delay a call. */ }
 }
}
