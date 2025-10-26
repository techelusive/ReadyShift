import { StyleSheet } from 'react-native'
import React, { useState } from 'react'

// screens
import Home from './screens/Home'
import Profile from './profile/Profile'
import Search from './components/Search'
import Login from './screens/Login'
import Otp from './screens/Otp'
import Splash from './screens/Splash'
import Preference from './profile/Preference'
import Availability from './profile/Availability'
import Bank from './profile/Bank'
import GetInstantWork from './screens/GetInstantWork'

// Form
import AddInstantShift from './form/AddInstantShift'

// navigation & icons
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native' 
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import MaterialIcons from '@react-native-vector-icons/material-icons'

// Tabs
import FirstTimeLogin from './worker/FirstTimeLogin'
import Shifts from './Tabs/Shifts'
import NewShift from './Tabs/NewShift'
import Inbox from './Tabs/Inbox'
import UserProfile from './Tabs/UserProfile'
import Notifications from './screens/Notifications'
import SearchPosts from './screens/SearchPosts'

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {

    const [modalVisible, setModalVisible] = React.useState(false);

    return (
        <>
        <Tab.Navigator screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: {
          backgroundColor: '#1e1e2d',
          borderTopWidth: 0,
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Explore') iconName = 'bolt'
        //   else if (route.name === 'Explore') iconName = 'explore';
          else if (route.name === 'Shifts') iconName = 'event';
          else if (route.name === 'NewShift') iconName = 'add';
          else if (route.name === 'Inbox') iconName = 'chat';
          else if (route.name === 'Profile') iconName = 'person';

          return <MaterialIcons name={iconName} size={26} color={color} />;
        },
      })}
    >
        <Tab.Screen name="Explore" component={FirstTimeLogin} />
        <Tab.Screen name="Shifts" component={Shifts} />
        {/* adding post shift modal buttons */}
        <Tab.Screen 
        name="NewShift" 
        component={NewShift} 
        
        listeners={{ 
            tabPress: (e) => {
                e.preventDefault(); // prevent navigation
                setModalVisible(true); // open modal instead
            },
        }}
        />
        <Tab.Screen name="Inbox" component={Inbox} />
        <Tab.Screen name="Profile" component={UserProfile} />
        </Tab.Navigator>

        <NewShift visible={modalVisible} onClose={() => setModalVisible(false)} />
        </>
    );
};

const StackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ 
            headerShown: false,
        }}>
            <Stack.Screen name="Splash" component={Splash} />
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Search" component={Search} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Otp" component={Otp} />

            {/* Once logged in, show the Tab Navigator */}
            <Stack.Screen name="Main" component={TabNavigator} />

            <Stack.Screen name="Profile" component={Profile} />
            <Stack.Screen name="Preference" component={Preference} />
            <Stack.Screen name="Availability" component={Availability} />
            <Stack.Screen name="Bank" component={Bank} />
            <Stack.Screen name="GetInstantWork" component={GetInstantWork} />
            <Stack.Screen name="Notification" component={Notifications} />
            <Stack.Screen name="SearchPosts" component={SearchPosts} />
            <Stack.Screen name="AddInstantShift" component={AddInstantShift} />
        </Stack.Navigator>
    )
}

export default function Layout() {
    return (
        
        <NavigationContainer>
            <StackNavigator />
        </NavigationContainer>
    )
}

const styles = StyleSheet.create({})