//Lecture de texte d'un cantique donné

import { View, Text, ScrollView, Dimensions, StatusBar } from 'react-native'
import { useSelector } from 'react-redux'
import LecteurAudio from '../tools/LecteurAudio'

import {useHeaderHeight} from '@react-navigation/elements' 
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { useTheme } from '../tools/ThemeContext'

const Lecture = (props) => {

  const {colors} = useTheme()

  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const windowHeight = Dimensions.get('window').height;

  // La zone utile réelle est :
  const contentHeight = windowHeight - headerHeight - insets.bottom;

  const song = useSelector(state=>state.song)
  return (
    <View style={{flex:1,height:contentHeight,alignItems:'center',backgroundColor:'rgba(63,67,89,0.5)',paddingBottom:5}}>
      <ScrollView>
        {
          song.corps.map((item,index)=>{
            switch( item.type){
              case 'couplet':
                return(
                  <View key={index} style={{backgroundColor:colors.bg1,marginTop:5,marginLeft:5,marginRight:5,padding:5,borderRadius:10}}>
                    <Text selectable style={{maxWidth:Dimensions.get('window').width-10,fontSize:18,color:colors.text1,textAlign:'center',fontStyle:'italic'}}>{item.content}</Text>
                  </View>
                )
              case 'refrain':
                return(
                  <View key={index} style={{backgroundColor:colors.bg1,marginTop:5,marginLeft:5,marginRight:5,padding:5,borderRadius:10}}>
                    <Text selectable style={{fontWeight:'bold',maxWidth:Dimensions.get('window').width-10,fontSize:18,color:colors.text1,fontStyle:'italic',textAlign:'center'}}>{item.content}</Text>
                  </View>
                )
              case 'bridge':
                return(
                  <View key={index} style={{backgroundColor:colors.bg1,marginTop:5,marginLeft:5,marginRight:5,padding:5,borderRadius:10}}>
                    <Text selectable style={{maxWidth:Dimensions.get('window').width-10,fontSize:18,color:colors.text1,textAlign:'center',fontStyle:'italic'}}>{item.content}</Text>
                  </View>
                )
              default:
                return(
                  <View key={index} style={{backgroundColor:'rgba(63,67,89,1)',marginTop:5,marginLeft:5,marginRight:5,padding:5,borderRadius:10}}>
                    <Text selectable  style={{maxWidth:Dimensions.get('window').width-10,fontSize:18,color:colors.text1,fontStyle:'italic',fontWeight:'bold'}}>{item.content}</Text>
                  </View>
                )
            }
          })
        }
      </ScrollView>
      <LecteurAudio url={song.url} title={song.titre} />
    </View>
  )
}

export default Lecture