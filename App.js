import React, { useState } from "react";
import { SafeAreaView, View, Text, ScrollView, Pressable, TextInput, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

const C = { bg:"#0B0911", panel:"#171321", panel2:"#211A2E", purple:"#B98BFF", gold:"#E5C477", text:"#F7F2FF", muted:"#A99FB7" };
const shows = [
  { title:"Aşkın Gölgesinde", genre:"Romantik · Mini dizi", episodes:"24 bölüm", tag:"ÖNE ÇIKAN" },
  { title:"Son Sır", genre:"Gizem · Gerilim", episodes:"18 bölüm", tag:"YENİ" },
  { title:"Kayıp Zaman", genre:"Dram · Yabancı", episodes:"12 bölüm", tag:"POPÜLER" },
  { title:"Gece Yarısı", genre:"Suç · Gerilim", episodes:"16 bölüm", tag:"PREMIUM" }
];

function Pill({children, active=false, onPress}) {
  return <Pressable onPress={onPress} style={[s.pill, active && s.pillActive]}><Text style={[s.pillText, active && {color:C.bg}]}>{children}</Text></Pressable>;
}
export default function App() {
  const [tab,setTab] = useState("Keşfet");
  const [query,setQuery] = useState("");
  const [plan,setPlan] = useState("Aylık");
  const [quality,setQuality] = useState("Otomatik");
  const [selected,setSelected] = useState(null);
  const filtered = shows.filter(x => x.title.toLowerCase().includes(query.toLowerCase()));
  return <SafeAreaView style={s.safe}><StatusBar style="light" />
    <View style={s.header}>
      <View><Text style={s.brand}>MAGNUS<Text style={{color:C.gold}}>BANE</Text></Text><Text style={s.tagline}>HİKÂYELERİN YENİ ADRESİ</Text></View>
      <Pressable style={s.avatar} onPress={()=>setTab("Profil")}><Text style={s.avatarText}>MB</Text></Pressable>
    </View>
    <ScrollView contentContainerStyle={s.content}>
      {tab==="Keşfet" && <>
        <View style={s.hero}>
          <Text style={s.eyebrow}>MAGNUSBANE ORIGINALS</Text>
          <Text style={s.heroTitle}>Her bölümde{"\n"}yeni bir dünya.</Text>
          <Text style={s.heroDesc}>Türkçe ve yabancı mini dizileri keşfet.</Text>
          <Pressable style={s.primary} onPress={()=>setSelected(shows[0])}><Text style={s.primaryText}>ŞİMDİ KEŞFET  ›</Text></Pressable>
        </View>
        <Text style={s.section}>Senin için seçtiklerimiz</Text>
        <TextInput value={query} onChangeText={setQuery} placeholder="Dizi ara..." placeholderTextColor={C.muted} style={s.search}/>
        {filtered.map((item,i)=><Pressable key={item.title} style={s.show} onPress={()=>setSelected(item)}>
          <View style={[s.poster,{backgroundColor:[ "#342347","#242D40","#3B2630","#29243B"][i%4]}]}>
            <Text style={s.posterMark}>MB</Text><Text style={s.posterSmall}>{item.tag}</Text>
          </View>
          <View style={{flex:1,justifyContent:"center",gap:5}}>
            <Text style={s.showTitle}>{item.title}</Text><Text style={s.muted}>{item.genre}</Text><Text style={s.muted}>{item.episodes}</Text>
          </View>
          <Text style={{color:C.purple,fontSize:22}}>›</Text>
        </Pressable>)}
      </>}
      {tab==="Premium" && <View style={s.card}>
        <Text style={s.eyebrow}>MAGNUSBANE PREMIUM</Text><Text style={s.big}>Sinemanın keyfi,{"\n"}kesintisiz.</Text>
        <Text style={s.muted}>Reklamsız izleme · Özel içerikler · 4K seçeneği</Text>
        <View style={s.row}><Pill active={plan==="Aylık"} onPress={()=>setPlan("Aylık")}>Aylık</Pill><Pill active={plan==="Yıllık"} onPress={()=>setPlan("Yıllık")}>Yıllık</Pill></View>
        <Text style={s.planName}>{plan} Premium</Text><Text style={s.muted}>Fiyat ve ödeme, mağaza bağlantısı kurulduğunda tanımlanacak.</Text>
        <Pressable style={s.primary} onPress={()=>{}}><Text style={s.primaryText}>PREMIUM'U KEŞFET</Text></Pressable>
      </View>}
      {tab==="Profil" && <View style={s.card}><Text style={s.section}>Hesabım</Text><Text style={s.showTitle}>Misafir kullanıcı</Text><Text style={s.muted}>Üyelik ve izleme geçmişi için hesap servisi bağlanacak.</Text><Text style={s.section}>Video kalitesi</Text><View style={s.row}>{["1080p","4K","Otomatik"].map(q=><Pill key={q} active={quality===q} onPress={()=>setQuality(q)}>{q}</Pill>)}</View><Text style={s.muted}>Seçili kalite: {quality}</Text></View>}
      {tab==="Listem" && <View style={s.card}><Text style={s.section}>Listem</Text><Text style={s.muted}>Favorilerine eklediğin diziler burada görünecek.</Text></View>}
      {selected && <View style={s.detail}><Pressable onPress={()=>setSelected(null)}><Text style={s.close}>✕ Kapat</Text></Pressable><Text style={s.eyebrow}>DİZİ DETAYI</Text><Text style={s.big}>{selected.title}</Text><Text style={s.muted}>{selected.genre} · {selected.episodes}</Text><Text style={[s.muted,{marginTop:12}]}>Bölüm videoları, yayın hakları ve içerik kataloğu bağlandığında burada oynatılacak.</Text><Pressable style={s.primary} onPress={()=>setSelected(null)}><Text style={s.primaryText}>TAMAM</Text></Pressable></View>}
    </ScrollView>
    <View style={s.nav}>{["Keşfet","Listem","Premium","Profil"].map((x)=><Pressable key={x} onPress={()=>{setSelected(null);setTab(x)}} style={s.navItem}><Text style={[s.navText,tab===x&&{color:C.purple}]}>{x}</Text></Pressable>)}</View>
  </SafeAreaView>;
}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:C.bg}, header:{paddingHorizontal:20,paddingTop:12,paddingBottom:14,flexDirection:"row",alignItems:"center",justifyContent:"space-between",borderBottomWidth:1,borderBottomColor:"#292233"},
 brand:{fontSize:22,fontWeight:"900",letterSpacing:2,color:C.text},tagline:{fontSize:8,letterSpacing:2,color:C.muted,marginTop:3},avatar:{width:38,height:38,borderRadius:19,backgroundColor:C.panel2,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:"#55436A"},avatarText:{color:C.gold,fontWeight:"800"},
 content:{padding:18,paddingBottom:30},hero:{padding:22,minHeight:220,justifyContent:"center",borderRadius:20,backgroundColor:"#241832",borderWidth:1,borderColor:"#503568",marginBottom:25},eyebrow:{color:C.gold,fontSize:10,fontWeight:"800",letterSpacing:2},heroTitle:{fontSize:31,fontWeight:"900",color:C.text,marginTop:12,lineHeight:36},heroDesc:{color:"#D0C5DC",marginTop:8},primary:{backgroundColor:C.gold,padding:14,borderRadius:12,alignSelf:"flex-start",marginTop:18},primaryText:{color:"#17111F",fontWeight:"900",letterSpacing:1,fontSize:11},
 section:{fontSize:19,fontWeight:"800",color:C.text,marginBottom:14,marginTop:8},search:{backgroundColor:C.panel,borderRadius:12,paddingHorizontal:14,paddingVertical:12,color:C.text,marginBottom:12,borderWidth:1,borderColor:"#30283C"},
 show:{flexDirection:"row",gap:14,backgroundColor:C.panel,padding:10,borderRadius:15,marginBottom:10,alignItems:"center"},poster:{width:78,height:104,borderRadius:10,alignItems:"center",justifyContent:"center"},posterMark:{fontSize:22,fontWeight:"900",color:"#E9D7FF",letterSpacing:2},posterSmall:{fontSize:7,color:C.gold,marginTop:8,letterSpacing:1},showTitle:{fontSize:15,fontWeight:"800",color:C.text},muted:{color:C.muted,fontSize:12,lineHeight:18},nav:{flexDirection:"row",justifyContent:"space-around",paddingVertical:14,backgroundColor:"#120F19",borderTopWidth:1,borderTopColor:"#292233"},navItem:{paddingHorizontal:8},navText:{color:C.muted,fontSize:12,fontWeight:"700"},
 card:{backgroundColor:C.panel,padding:20,borderRadius:18,borderWidth:1,borderColor:"#3A2D4A",gap:14},big:{fontSize:28,fontWeight:"900",color:C.text,lineHeight:34,marginTop:10},row:{flexDirection:"row",gap:9,marginTop:8},pill:{paddingVertical:10,paddingHorizontal:16,borderRadius:20,borderWidth:1,borderColor:"#5B4B6C"},pillActive:{backgroundColor:C.gold,borderColor:C.gold},pillText:{color:C.text,fontWeight:"700",fontSize:12},planName:{fontSize:18,fontWeight:"800",color:C.gold},detail:{backgroundColor:C.panel2,padding:18,borderRadius:16,marginTop:16,borderWidth:1,borderColor:"#6A4B85"},close:{color:C.gold,textAlign:"right",marginBottom:18,fontWeight:"700"}
});
