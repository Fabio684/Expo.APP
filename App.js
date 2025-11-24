import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Modal,
  Image,
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('Lobby');
  const [name, setName] = useState('');
  const [participants, setParticipants] = useState([]);
  const [winnersCount, setWinnersCount] = useState('1');
  const [modalVisible, setModalVisible] = useState(false);
  const [lastWinners, setLastWinners] = useState([]);
  const [history, setHistory] = useState([]);

  function Lobby() {
    return (
      <SafeAreaView style={styles.container}>
        <Image 
          source={require('./assets/images.jpeg')} 
          style={styles.lobbyImage}
        />
        <Text style={[styles.title, { marginTop: 20}]}>Expo APP</Text>
        <Text style={[styles.sub, { marginTop: 35 }]}>Faça aqui o seu sorteio</Text>
        <View style={{ height: 100 }} />
        <TouchableOpacity style={[styles.button, { alignSelf: 'center', paddingHorizontal: 20 }]} onPress={() => setScreen('Main')}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  function addParticipant() {
    const trimmed = name.trim();
    if (!trimmed) return Alert.alert('Aviso', 'Digite o nome de um participante.');
    if (participants.includes(trimmed)) return Alert.alert('Aviso', 'Participante já adicionado.');
    setParticipants(prev => [...prev, trimmed]);
    setName('');
  }

  function removeParticipant(item) {
    setParticipants(prev => prev.filter(p => p !== item));
  }

  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function draw() {
    const n = parseInt(winnersCount, 10) || 1;
    if (participants.length === 0) return Alert.alert('Aviso', 'Adicione participantes antes de sortear.');
    if (n <= 0) return Alert.alert('Aviso', 'Número de vencedores inválido.');
    if (n > participants.length) return Alert.alert('Aviso', 'Número de vencedores maior que participantes.');

    const shuffled = shuffle(participants);
    const winners = shuffled.slice(0, n);
    setLastWinners(winners);
    setHistory(prev => [{ date: new Date().toLocaleString(), winners }, ...prev]);
    setModalVisible(true);
  }

  if (screen === 'Lobby') {
    return <Lobby />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <TouchableOpacity onPress={() => setScreen('Lobby')}>
          <Text style={{ color: '#2b8aef', fontWeight: '600', height: 80  }}>{'◀ Voltar'}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>App de Sorteio</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={styles.row}>
        <TextInput
          placeholder="Nome do participante"
          value={name}
          onChangeText={setName}
          style={styles.input}
          onSubmitEditing={addParticipant}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.button} onPress={addParticipant}>
          <Text style={styles.buttonText}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.row, { marginTop: 8 }]}>
        <TextInput
          placeholder="Número de vencedores"
          value={winnersCount}
          onChangeText={setWinnersCount}
          keyboardType="numeric"
          style={[styles.input, { flex: 0.5 }]}
        />
        <TouchableOpacity style={[styles.button, { flex: 0.5, marginLeft: 8 }]} onPress={draw}>
          <Text style={styles.buttonText}>Sortear</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sub}>Participantes ({participants.length})</Text>
      <FlatList
        data={participants}
        keyExtractor={item => item}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemText}>{item}</Text>
            <TouchableOpacity onPress={() => removeParticipant(item)}>
              <Text style={styles.remove}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum participante ainda.</Text>}
      />

      <Text style={[styles.sub, { marginTop: 8 }]}>Histórico</Text>
      <FlatList
        data={history}
        keyExtractor={(item, idx) => idx.toString()}
        style={[styles.list, { maxHeight: 140 }]}
        renderItem={({ item }) => (
          <View style={styles.historyRow}>
            <Text style={styles.historyDate}>{item.date}:</Text>
            <Text style={styles.historyText}>{item.winners.join(', ')}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum sorteio feito ainda.</Text>}
      />

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Vencedor(es)</Text>
            {lastWinners.map((w, i) => (
              <Text key={i} style={styles.modalWinner}>{`${i + 1}. ${w}`}</Text>
            ))}
            <TouchableOpacity
              style={[styles.button, { alignSelf: 'stretch', marginTop: 12 }]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f7f7f8' },
  lobbyImage: { width: 100, height: 100, alignSelf: 'center', marginTop: 40, borderRadius: 50 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  button: {
    backgroundColor: '#2b8aef',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
    marginLeft: 8,
  },
  buttonText: { color: '#fff', fontWeight: '600', textAlign: 'center' },
  sub: { marginTop: 12, fontWeight: '600' },
  list: { marginTop: 8, backgroundColor: '#fff', borderRadius: 6 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemText: { fontSize: 16 },
  remove: { color: '#e53935' },
  empty: { padding: 12, color: '#666' },
  historyRow: { padding: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
  historyDate: { fontWeight: '600' },
  historyText: { color: '#333' },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { width: '85%', backgroundColor: '#fff', padding: 16, borderRadius: 8, alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  modalWinner: { fontSize: 16, marginVertical: 4 }
});


