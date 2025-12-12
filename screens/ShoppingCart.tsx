import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'

const CartScreen = ({ navigation }: any) => {
  return (
    <ScrollView 
      className='flex-1 bg-gray-50'
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <View className='p-6'>
        <Text className='text-4xl font-bold text-gray-800 mb-8'>ตะกร้าสินค้า</Text>
      </View>

      <View className='flex-1 items-center justify-center px-6 pb-20'>
        
        <Text className='text-8xl mb-6'>🧺</Text> 
        
        <Text className='text-2xl font-bold text-gray-700 mb-2'>
          ตะกร้าสินค้าของคุณว่างเปล่า
        </Text>
        
        <Text className='text-base text-gray-500 text-center mb-8'>
          คุณยังไม่ได้เพิ่มสินค้าใดๆ ในตะกร้า{"\n"}ไปเลือกซื้อสินค้ากันเลย!
        </Text>

        <TouchableOpacity 
          className='bg-blue-600 p-4 rounded-xl w-full max-w-xs shadow-lg'
          onPress={() => navigation.navigate("Home")} 
        >
          <Text className='text-white text-center text-lg font-bold'>
            🛍️ กลับไปช้อปปิ้ง
          </Text>
        </TouchableOpacity>

      </View>
      
    </ScrollView>
  )
}

export default CartScreen