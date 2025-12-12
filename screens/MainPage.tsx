import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import React from "react";
import { items } from "../data/items";

const HomeScreen = ({ navigation }: any) => {
  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="px-6 py-4">
        <Text className="text-4xl font-bold text-blue-900 mb-2">🛍️ Shopping App</Text>
        <Text className="text-2xl text-blue-500 mb-6">
          เลือกซื้อสินค้าคุณภาพดีได้ตามต้องการ
        </Text>
        
        <View className="border mb-5 border-b-gray-300"></View>
        <Text className="text-2xl font-bold mb-2 text-blue-500">สินค้าทั้งหมด {items.length} รายการ</Text>

        <View className="flex flex-row flex-wrap -mx-3"> 
          {items.map((p) => (
            <View key={p.id} className="w-full md:w-1/2 lg:w-1/3 p-3">
              <TouchableOpacity
                onPress={() => navigation.navigate("Detail", { items: p })}
                className="h-full transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl active:scale-[0.98]" 
              >
                <View className="bg-white rounded-xl shadow-lg overflow-hidden h-full border border-gray-100"> 
                  
                  <Image
                    source={{ uri: p.image }}
                    style={{ width: '100%', height: 250 }} 
                    resizeMode="cover"
                  />
                  
                  <View className="p-4 flex-1">
                    <Text className="text-xl font-bold text-blue-800 mb-2">{p.name}</Text>
                    <Text className="text-base text-gray-600 line-clamp-2">{p.description}</Text> 
                  </View>

                  <View className="p-4 border-t border-gray-100 bg-gray-50">
                     <Text className="text-2xl font-extrabold text-red-600">
                         {p.price ? `฿${p.price.toLocaleString('th-TH')}` : "ราคาไม่ระบุ"} 
                     </Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </View>

      </View>
    </ScrollView>
  );
};

export default HomeScreen;