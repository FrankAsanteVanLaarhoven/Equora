package app.equora.local;

public final class GuardPolicyTest {
 public static void main(String[] args) {
  for(String n:new String[]{"07700 900123","+447700900123","00447700900123"})
   assert GuardPolicy.key(n).equals("447700900123");
  for(String n:new String[]{"112","999","101","159","withheld","+4477009001234",null})
   assert GuardPolicy.key(n).isEmpty();
  assert GuardPolicy.decide("warn",false).equals("warn");
  assert GuardPolicy.decide("block",false).equals("block");
  assert GuardPolicy.decide("",true).equals("warn");
  assert GuardPolicy.decide("",false).equals("allow");
  System.out.println("Guard policy checks passed");
 }
}
