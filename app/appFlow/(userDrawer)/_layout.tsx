import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function DrawerLayout() {  
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <Drawer 
    screenOptions={{
        headerShown: false, 
        drawerType:'front',
        swipeEnabled:false,
    }} 
    // drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      {/* <Drawer.Screen name="(userTabs)"  
       options={{
         drawerItemStyle: { display: "none" }
       }}
     />
     */}
    </Drawer>
    </GestureHandlerRootView> 
  );
}