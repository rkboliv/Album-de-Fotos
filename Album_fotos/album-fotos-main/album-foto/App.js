import React, { useState, useEffect } from 'react';
import { View, FlatList, Text, Button, TextInput, Image } from 'react-native';
import CaptureImage from './CaptureImage';

// Função para adicionar foto ao JSON-Server
const addPhoto = async (uri, titulo, descricao) => {
  const newPhoto = {
    titulo_foto: titulo,
    descricao_foto: descricao,
    data_foto: new Date().toISOString(),
    uri: uri,
  };

  await fetch('http://localhost:5000/fotos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newPhoto),
  });
};

// Função para listar fotos
const fetchFotos = async (setFotos) => {
  const response = await fetch('http://localhost:5000/fotos');
  const data = await response.json();
  setFotos(data);
};

const AlbumScreen = () => {
  const [fotos, setFotos] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');

  useEffect(() => {
    fetchFotos(setFotos);
  }, []);

  const handleAddPhoto = (uri) => {
    if (titulo && descricao) {
      addPhoto(uri, titulo, descricao);
      setTitulo('');
      setDescricao('');
    } else {
      alert("Por favor, preencha todos os campos.");
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <CaptureImage onCapture={handleAddPhoto} />
      <TextInput
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
        style={{ height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
        style={{ height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10 }}
      />
      <Button title="Salvar Foto" onPress={() => handleAddPhoto()} />
      <FlatList
        data={fotos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 20 }}>
            <Image source={{ uri: item.uri }} style={{ width: 100, height: 100 }} />
            <Text>{item.titulo_foto}</Text>
            <Text>{item.descricao_foto}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default AlbumScreen;
