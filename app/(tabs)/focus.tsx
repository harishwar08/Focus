import { StyleSheet, Text, View } from 'react-native';

export default function FocusScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.label}>Focus</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#f4ecd8',
    fontSize: 32,
    letterSpacing: 2,
  },
});
