import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'

const TabIcons = ({focused, title, icons} : any) => {
    if(focused){
    return(
        <ImageBackground
        source={images.highlight}
        className='flex flex-row w-full flex-1 min-w-[100px] border min-h-[3rem] mt-[0.5rem] justify-center rounded-full overflow-hidden'
        >
            <Image source={icons} tintColor={'#151312'} className='mt-3.5'/>
            <Text className='text-secondary text-sm text-base font-semibold mt-3.5 ml-2'>{title}</Text>
        </ImageBackground>
    )
}
return(
    <View className='size-full items-center mt-4 rounded-full'>
        <Image source={icons} tintColor={'#A8B5DB'} className='size-5'/>
    </View>
)
}

const _layout = () => {
  return (
    <Tabs
    screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle:{
            width: '100%',
            height: '100%',
            justifyContent: 'space-between',
            alignItems:'center'
        },
        tabBarStyle:{
            backgroundColor: '#0f0D23',
            borderRadius: 50,
            marginHorizontal: 20,
            marginBottom: 36,
            height: 48,
            position: 'absolute',
            overflow: 'hidden',
            borderColor: '#0f0D23'


        }
    }}>
        <Tabs.Screen 
            name='index'
            options={{
                title: 'Home',
                headerShown: false,
                tabBarIcon: ({focused}) => (
                    <TabIcons 
                        focused={focused}
                        icons={icons.home}
                        title="Home"
                    />
                )
                
            }}
        />
        <Tabs.Screen 
            name='search'
            options={{
                title: 'Search',
                headerShown: false,
                tabBarIcon: ({focused}) => (
                    <TabIcons 
                        focused={focused}
                        icons={icons.search}
                        title="Search"
                    />
                )
                
            }}
        />
        <Tabs.Screen 
            name='saved'
            options={{
                title: 'Saved',
                headerShown: false,
                tabBarIcon: ({focused}) => (
                    <TabIcons 
                        focused={focused}
                        icons={icons.save}
                        title="Saved"
                    />
                )
                
            }}
        />
        <Tabs.Screen 
            name='profile'
            options={{
                title: 'Profile',
                headerShown: false,
                tabBarIcon: ({focused}) => (
                    <TabIcons 
                        focused={focused}
                        icons={icons.person}
                        title="Profile"
                    />
                )
                
            }}
        />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})

