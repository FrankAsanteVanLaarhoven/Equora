package app.equora.local;
final class GuardPolicy {
 static String key(String raw){
  if(raw==null)return "";
  String n=raw.replaceAll("[ ()-]","");
  if(!n.matches("(?:[+]44|0044|0)[1-35789][0-9]{9}"))return "";
  return "44"+n.substring(n.length()-10);
 }
 static String decide(String mode,boolean failed){
  if("block".equals(mode))return "block";
  if("warn".equals(mode)||failed)return "warn";
  return "allow";
 }
}
