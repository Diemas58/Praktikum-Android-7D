import { FlatList, StyleSheet, View } from 'react-native';

import Card from '@/components/Card';

const dataCard = require('@/assets/dataCard.json');

type Post = {
  id: number;
  sumberGambar: string;
  judul: string;
  keterangan: string;
};

export default function Index() {
  return (
    <View style={styles.container}>
      <FlatList
        data={dataCard.posts}
        keyExtractor={(item: Post) => item.id.toString()}
        renderItem={({ item }: { item: Post }) => (
          <Card
            id={item.id}
            sumberGambar={item.sumberGambar}
            judul={item.judul}
            keterangan={item.keterangan}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
