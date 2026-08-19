import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { useEffect, useState } from 'react';

export default function App() {
  //type para representar a tabela
  type Tarefa ={
    id:number;
    descricao: string;
  }

  //hooks de estado, precisa ter um pra representar a coexao com o banco de dados
  const [descricao, setDescricao] = useState("");
  const [tarefa, setTarefa] = useState<Tarefa[]>([]);
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);

  //hooks de useEffect - efeito colateral
  useEffect(() =>{ //criar e abrir o arquivo do banco
    const iniciarDb = async () =>{
      const database: SQLite.SQLiteDatabase = await SQLite.openDatabaseAsync('tarefas.db');
      setDb(database);
      await database.execAsync(
        `CREATE TABLE IF NOT EXISTS tarefas(
        id INTEGER PRIMARY KEY AUTOINCREMENT, descricao TEXT
        );
        `
      );
    };
    //chama s arrow funtion pra evitar problemas async
    iniciarDb(),
  }, []);

  return (
    <View style={styles.container}>
      <Text>Minhas tarefas</Text>
      <TextInput 
        placeholder='digite a tarefa'
        value={descricao}
        onChangeText={setdescricao}
        style={styles.texto}
      />

      <Button title='adicionar tarefa' onPress={adicionarTarefa}
      />

      <FlatList
      data={tarefas}
      keyExtractor={(item)=>item.id}
      renderItem={
        ({item}) => (
          <View style={styles.lista}> 
          <Button title='excluir' onPress={} />
          <Button title='editar' onPress={} />
          </View>
        )}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },

  lista:{
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 2,
    borderBottomColor: 'red',
  },
  texto:{
    borderWidth: 2,
    borderColor: 'red',
    padding: 10,
    marginBottom: 10,
  },
});
