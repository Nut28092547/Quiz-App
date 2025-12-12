import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import React from "react";

const Profile = () => {
  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-gray-50 to-sky-100">
      <View className="items-center px-5 pt-16 pb-8">
        <View className="relative">
          <View className="absolute inset-0 bg-gradient-to-br from-teal-400 to-green-500 rounded-full blur-xl opacity-30 top-4 scale-105" />
          
          <View className="bg-gradient-to-br from-teal-500 to-green-600 p-1.5 rounded-full shadow-lg shadow-green-500/50">
            
            <View className="p-1 rounded-full bg-white">
              <Image
                className="w-36 h-36 rounded-full"
                source={{
                  uri: "https://scontent.fbkk22-2.fna.fbcdn.net/v/t39.30808-6/471504983_1115628360094686_6778919877473351059_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeFyN2kbYFm7VJzX_02k0uJV_9IlOt9tZ_f_0iU6321n9x6cTjopcaOXfoSvDLvCYMJj2btZ0UDzQI_8kMbCBw8M&_nc_ohc=UDsB_Oq_itkQ7kNvwGNo4qX&_nc_oc=AdlFMj3Z6nRew-kswSqvHjbT_7i6wRJndLwD4zAVviyJw3oGRXBRcttq6ARxC6iesoY&_nc_zt=23&_nc_ht=scontent.fbkk22-2.fna&_nc_gid=xg5jrhVDal6Fum0E0IM2Rw&oh=00_AfnMHIIosOWW43N1OTek5lolJxTYxnR8AAAR0DVVohOWhA&oe=694156CD", 
                }}
              />
            </View>
          </View>
        </View>

        <Text className="text-3xl font-bold mt-6 text-gray-800">Natthawut Yimpan</Text>
        <Text className="text-green-600 text-base mt-1 font-medium">
          Welcome back!
        </Text>

        <View className="w-full bg-white/80 backdrop-blur-lg p-6 mt-8 rounded-3xl shadow-2xl border border-gray-100">
          <View className="flex-row items-center mb-5">
            <View className="w-1 h-6 bg-gradient-to-b from-teal-500 to-green-600 rounded-full mr-3" />
            <Text className="text-2xl font-bold text-gray-800">ข้อมูลส่วนตัว</Text>
          </View>

          <View className="mb-4 pb-4 border-b border-gray-100">
            <Text className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">
              Name
            </Text>
            <Text className="text-lg font-semibold text-gray-800">Natthawut</Text>
          </View>

          <View className="mb-4 pb-4 border-b border-gray-100">
            <Text className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">
              Lastname
            </Text>
            <Text className="text-lg font-semibold text-gray-800">Yimpan</Text>
          </View>

          <View className="mb-4 pb-4 border-b border-gray-100">
            <Text className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">
              Email
            </Text>
            <Text className="text-lg font-medium text-teal-600">
              beein00998a@gmail.com
            </Text>
          </View>

          <View className="mb-2">
            <Text className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">
              Address
            </Text>
            <Text className="text-base font-medium text-gray-700 leading-6">
              เลขที่ 70/79 บ้านสวนตาล{"\n"}
              ตำบลท่าพระยา อำเภอนครชัยศรี{"\n"}
              จังหวัดนครปฐม 73120
            </Text>
          </View>
        </View>

        <TouchableOpacity className="w-full bg-gradient-to-r from-teal-500 to-green-600 py-4 mt-6 rounded-2xl shadow-lg active:opacity-80">
          <Text className="text-white text-center text-lg font-bold">
            แก้ไขข้อมูล
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Profile;