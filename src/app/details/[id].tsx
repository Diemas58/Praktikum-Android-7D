import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

const dataCard = require('@/assets/dataCard.json');

type Post = {
  id: number;
  sumberGambar: string;
  judul: string;
  keterangan: string;
};

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const filteredData = dataCard.posts.filter((item: Post) => item.id === Number(id));
  const post: Post | undefined = filteredData[0];

  if (!post) {
    return (
      <View style={styles.container}>
        <Text style={styles.keterangan}>Data tidak ditemukan.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image style={styles.image} source={post.sumberGambar} />
      <View style={styles.bottom}>
        <Text style={styles.judul}>{post.judul}</Text>
        <Text style={styles.keterangan}>{post.keterangan}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bottom: {
    padding: 24,
    backgroundColor: '#fff',
    borderRadius: 24,
    position: 'absolute',
    marginTop: 330,
    width: '100%',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '60%',
  },
  judul: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  keterangan: {
    fontSize: 16,
    marginBottom: 24,
  },
});
