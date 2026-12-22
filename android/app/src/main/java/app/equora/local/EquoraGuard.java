package app.equora.local;
import android.app.NotificationManager;
import android.app.role.RoleManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.*;
import com.getcapacitor.annotation.*;

@CapacitorPlugin(name="EquoraGuard", permissions={@Permission(alias="alerts", strings={"android.permission.POST_NOTIFICATIONS"})})
public class EquoraGuard extends Plugin {
 private SharedPreferences rules(){return getContext().getSharedPreferences("guard",Context.MODE_PRIVATE);}
 @PluginMethod public void status(PluginCall call){
  JSObject out=new JSObject(),items=new JSObject();
  String label="Unavailable • needs Android 10 or newer";
  if(Build.VERSION.SDK_INT>=29){
   RoleManager rm=getContext().getSystemService(RoleManager.class);
   if(rm!=null && rm.isRoleAvailable(RoleManager.ROLE_CALL_SCREENING)){
    boolean active=rm.isRoleHeld(RoleManager.ROLE_CALL_SCREENING);
    boolean alerts=getContext().getSystemService(NotificationManager.class).areNotificationsEnabled();
    label=active?"Screening role granted"+(alerts?" • app notifications enabled":" • alerts off"):"Screening off";
   }else label="Call screening unavailable on this device";
  }
  for(String k:rules().getAll().keySet())items.put(k,rules().getString(k,""));
  out.put("rules",items);out.put("status",label);call.resolve(out);
 }
 @PluginMethod public void change(PluginCall call){
  String n=call.getString("number",""),mode=call.getString("mode","");
  if(!n.matches("44[1-35789][0-9]{9}")||!mode.matches("warn|block|remove")){call.reject("Invalid number rule");return;}
  SharedPreferences.Editor edit=rules().edit();
  if(mode.equals("remove"))edit.remove(n);else edit.putString(n,mode);
  if(edit.commit())call.resolve();else call.reject("Rule could not be saved");
 }
 @PluginMethod public void enable(PluginCall call){
  if(Build.VERSION.SDK_INT<29){call.reject("Requires Android 10+");return;}
  RoleManager rm=getContext().getSystemService(RoleManager.class);
  if(rm==null||!rm.isRoleAvailable(RoleManager.ROLE_CALL_SCREENING)){call.reject("Screening unavailable");return;}
  if(rm.isRoleHeld(RoleManager.ROLE_CALL_SCREENING))askAlerts(call);
  else startActivityForResult(call,rm.createRequestRoleIntent(RoleManager.ROLE_CALL_SCREENING),"roleDone");
 }
 @ActivityCallback private void roleDone(PluginCall call, ActivityResult result){
  if(call==null)return;
  if(result.getResultCode()==android.app.Activity.RESULT_OK)askAlerts(call);
  else call.resolve();
 }
 private void askAlerts(PluginCall call){
  if(Build.VERSION.SDK_INT>=33&&getPermissionState("alerts")!=PermissionState.GRANTED)
   requestPermissionForAlias("alerts",call,"alertsDone");
  else call.resolve();
 }
 @PermissionCallback private void alertsDone(PluginCall call){call.resolve();}
}
