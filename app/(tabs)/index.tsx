import { Text, View } from 'react-native';

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',   // important fix
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ fontSize: 20, color: 'black' }}>
        Hello Ashok 🚀
      </Text>
      <Text style={{ fontSize: 20, color: 'black' }}>
        Hello Asho 🚀
      </Text>
    </View>
  );
}