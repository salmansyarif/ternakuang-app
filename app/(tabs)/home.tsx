import { Image, StyleSheet, Platform, View, Text, TouchableOpacity, ScrollView } from "react-native";

import { HelloWave } from "@/components/HelloWave";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";
import {
  Entypo,
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import Home from "@/components/Home";
import Yuk from "@/components/Yuk";
import CardWithDec from "@/components/CardWithDec";

export default function HomeScreen() {
  const yuk = [
    {
      image: require("../../assets/images/poto.png"),
      tanggal: 'Hari ini, 12:00 WIB',
      title: 'Yuk ikut tes finansial ',
      harga: 'Free',
    },
    {
      image: require("../../assets/images/poto.png"),
      tanggal: 'Hari ini, 12:00 WIB',
      title: 'Yuk ikut tes finansial ',
      harga: 'Free',
    }
  ]

  const icon1 = [
    { title: "MANAJEMEN INCOME", image: require("../../assets/images/MANAJEMEN.png") },
    { title: "ASURANSI", image: require("../../assets/images/ASURANSI.png") },
    { title: "SAHAM", image: require("../../assets/images/SAHAM.png") },
    { title: "REKSA DANA", image: require("../../assets/images/REKSA.png") },
    { title: "CRYPTO NCY", image: require("../../assets/images/CRYPTO.png") },
    { title: "PEER TO PEER LENDING", image: require("../../assets/images/PER TO PER.png") },
    { title: "OBLIGASI", image: require("../../assets/images/OBLIGASI.png") },
    { title: "LAINNYA", image: require("../../assets/images/LAINYA.png") },
  ];
  return (
    <SafeAreaView>
      <ScrollView>
        <View style={tw`bg-neutral-950 h-full`}>
          <View style={tw`flex flex-row justify-between mt-5`}>
            <Text style={tw`text-white text-xl font-bold mt-2`}>
              Hai,Calon Sultan
            </Text>
            <View style={tw`flex flex-row gap-3`}>
              <MaterialCommunityIcons
                name="chat-processing"
                size={30}
                color={"white"}
              />
              <Ionicons name="person" size={30} color={"white"} />
            </View>
          </View>
          <View style={tw`bg-neutral-700  mt-5 w-105 h-17 border rounded-xl`}>
            <View style={tw`flex flex-row items-center  gap-3`}>
              <Feather
                name="bell"
                size={30}
                color="white"
                style={tw`mt-4 ml-3 bg-neutral-600 rounded-full`}
              />
              <Text style={tw` mt-4 text-white w-12/17`}>
                Nikmati insight, berita dan update terkini,{" "}
                <Text style={tw`text-green-600 font-bold`}>
                  nyalakan notifikasi
                </Text>
              </Text>
              <Entypo name="cross" size={30} color={"white"} style={tw`mt-4 ml-3`} />
            </View>
          </View>
          <Image source={require('../../assets/images/banner1.png')} style={tw`w-100% h-30 mt-3 rounded-xl`} />

          <View style={tw`mt-4 flex-row flex-wrap items-center justify-between `}>
            <Home icon={"graduation-cap"} text={"Modul Akademi"} />
            <Home icon={"slideshare"} text={"Community"} />
            <Home icon={"tag"} text={"Event Live"} />
            <Home icon={"typing"} text={"Grup Diskusi"} />
          </View>

          <View style={tw`bg-neutral-800  mt-5 w-105 h-20 border rounded-xl flex-row items-center justify-between`}>
            <View style={tw`flex-row items-center ml-4`}>
              <Image source={require("@/assets/images/poto.png")} style={tw`w-20 h-20 mr-3`} />
              <View>
                <Text style={tw`text-white font-bold text-sm`}>
                  Yuk, Ikuti <Text style={tw`text-green-400`}>Tes Finansial!</Text>
                </Text>
                <Text style={tw`text-gray-400 text-xs`}>
                  Dapatkan Saran & Rekomendasi Belajarmu
                </Text>
              </View>
            </View>

            <TouchableOpacity>
              <MaterialIcons name="navigate-next" size={30} color="white" style={tw`mt-2   ml-3 bg-green-400 rounded-full mr-3`} />
            </TouchableOpacity>
          </View>

          <View style={tw`flex-row justify-between items-center mx-4 my-2 mt-2`}>

            <View style={tw`flex-row items-center`}>
              
              <Text style={tw`text-white text-sm font-semibold`}><Text style={tw`text-lg `}>🗓️  </Text>Ikuti Live Event Terdekat</Text>
            </View>


            <TouchableOpacity>
              <Text style={tw`text-gray-400 text-xs font-medium`}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal >
            <View style={tw`flex flex-row gap-4 mt-3`}>
              {yuk.map((item) => (
                <Yuk img={item.image} tanggal={item.tanggal} title={item.title} harga={item.harga} />
              ))}

            </View>
          </ScrollView>

          <ScrollView horizontal >
            <View style={tw`flex flex-row gap-4 mt-5`}>
              {yuk.map((item) => (
                <Yuk img={item.image} tanggal={item.tanggal} title={item.title} harga={item.harga} />
              ))}
            </View>
          </ScrollView>
          <View style={tw`flex-row justify-between items-center mx-4 my-2 mt-2`}>
            <View style={tw`flex-row items-center w-530/535 rounded-lg h-8`}>
              
              <Text style={tw`text-white text-sm font-semibold`}><Text style={tw`text-lg `}>📖  </Text>Mau Belajar Apa Hari ini</Text>
            </View>
          </View>



          <View style={tw`flex-row bg-neutral-800 p-2 rounded-lg mx-2 mb-2 flex-wrap justify-between `}>
            {icon1.map((item) => (
              <Icon title={item.title} image={item.image} />
            ))}
          </View>




          <View style={tw`flex-row justify-between items-center mx-4 my-2 mt-2`}>
            <View style={tw`flex-row items-center w-530/535 rounded-lg h-8`}>
              <Text style={tw`text-white text-sm font-semibold`}><Text style={tw`text-lg `}>🎉  </Text>Terbaru Di Ternak Uang</Text>
            </View>
          </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View
            style={tw`flex-row justify-between gap-3`}
          >
            <CardWithDec title="Modul" />
            <CardWithDec title="Watchlist" />
            <CardWithDec title="News" />
            <CardWithDec title="Events" />
            <CardWithDec title="Reports" />
            <CardWithDec title="Recording" />
          </View>
        </ScrollView>
        </View>


      </ScrollView>
    </SafeAreaView>
  );
}
