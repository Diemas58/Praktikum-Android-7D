import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  id: number;
  sumberGambar?: string;
  judul: string;
  keterangan: string;
  clickable?: boolean;
};

const PlaceholderImage = require('@/assets/images/08.jpeg');

export default function Card({
  id,
  sumberGambar,
  judul,
  keterangan,
  clickable = true,
}: Props) {
  const imageSource = sumberGambar ? { uri: sumberGambar } : PlaceholderImage;

  const content = (
    <View style={styles.panel}>
      <Image style={styles.image} source={imageSource} />
      <View>
        <Text style={styles.textWhite}>{judul}</Text>
        <Text style={styles.textWhiteKecil}>{keterangan}</Text>
      </View>
    </View>
  );

  if (!clickable) {
    return content;
  }

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: '/details/[id]',
          params: { id: String(id) },
        })
      }>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#25292e',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textWhite: {
    fontSize: 20,
    color: '#fff',
  },
  textWhiteKecil: {
    fontSize: 12,
    color: '#fff',
  },
  image: {
    width: 80,
    height: 60,
    marginEnd: 24,
    borderRadius: 10,
  },
});
