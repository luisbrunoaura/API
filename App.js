import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import {
  Provider as PaperProvider,
  DefaultTheme,
  Text,
  TextInput,
  Menu,
  Button,
  ActivityIndicator,
  Card,
  Title,
  Paragraph,
  Avatar,
  Portal,
  Modal,
} from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#6200ee',
    accent: '#03dac4',
    background: '#000000',
    surface: '#121212',
    text: '#ffffff',
    placeholder: '#A1A1A1',
  },
};

export default function App() {
  const [cepInput, setCepInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    logradouro: '',
    bairro: '',
    localidade: '',
    uf: '',
    complemento: '',
  });
  const [numero, setNumero] = useState('');
  const [error, setError] = useState('');

  const cardStyle = {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: '#1a1a1a',
  };

  const textStyle = {
    color: '#ffffff',
  };

  const estados = [
    { label: 'Acre', value: 'AC' },
    { label: 'Alagoas', value: 'AL' },
    { label: 'Amapá', value: 'AP' },
    { label: 'Amazonas', value: 'AM' },
    { label: 'Bahia', value: 'BA' },
    { label: 'Ceará', value: 'CE' },
    { label: 'Espírito Santo', value: 'ES' },
    { label: 'Goiás', value: 'GO' },
    { label: 'Maranhão', value: 'MA' },
    { label: 'Mato Grosso', value: 'MT' },
    { label: 'Mato Grosso do Sul', value: 'MS' },
    { label: 'Minas Gerais', value: 'MG' },
    { label: 'Pará', value: 'PA' },
    { label: 'Paraíba', value: 'PB' },
    { label: 'Paraná', value: 'PR' },
    { label: 'Pernambuco', value: 'PE' },
    { label: 'Piauí', value: 'PI' },
    { label: 'Rio de Janeiro', value: 'RJ' },
    { label: 'Rio Grande do Norte', value: 'RN' },
    { label: 'Rio Grande do Sul', value: 'RS' },
    { label: 'Rondônia', value: 'RO' },
    { label: 'Roraima', value: 'RR' },
    { label: 'Santa Catarina', value: 'SC' },
    { label: 'São Paulo', value: 'SP' },
    { label: 'Sergipe', value: 'SE' },
    { label: 'Tocantins', value: 'TO' },
  ];

  const [estadoMenuVisible, setEstadoMenuVisible] = useState(false);

  const buscarCep = async () => {
    const cleanedCep = cepInput.replace(/[^0-9]/g, '');

    if (cleanedCep.length !== 8) {
      Alert.alert('CEP inválido', 'Digite um CEP com 8 dígitos.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const url = `https://viacep.com.br/ws/${cleanedCep}/json/`;
      const resp = await fetch(url);
      const data = await resp.json();

      if (data.erro) {
        setError('CEP não encontrado.');
        setAddress({
          logradouro: '',
          bairro: '',
          localidade: '',
          uf: '',
          complemento: '',
        });
      } else {
        setAddress({
          logradouro: data.logradouro || '',
          bairro: data.bairro || '',
          localidade: data.localidade || '',
          uf: data.uf || '',
          complemento: data.complemento || '',
        });
      }
    } catch (err) {
      setError('Erro na consulta. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PaperProvider theme={theme}>
      <ScrollView contentContainerStyle={{ padding: 16, backgroundColor: '#000000', minHeight: '100%' }} keyboardShouldPersistTaps="handled">
        <Card style={cardStyle}>
          <Card.Title
            title="CEP Radical"
            titleStyle={textStyle}
            subtitle="ViaCEP API"
            subtitleStyle={textStyle}
            left={(props) => <Avatar.Icon {...props} icon="map-search" />}
          />
          <Card.Content>
            <Title style={textStyle}>Consulte seu endereço</Title>
            <Paragraph style={textStyle}>Digite o CEP e veja os dados carregarem automaticamente.</Paragraph>
          </Card.Content>
        </Card>

        <TextInput
          label="CEP"
          mode="outlined"
          placeholder="00000-000"
          value={cepInput}
          onChangeText={setCepInput}
          keyboardType="numeric"
          maxLength={9}
          style={{ marginBottom: 12, backgroundColor: '#121212', borderColor: theme.colors.primary }}
          textColor="#FFFFFF"
          outlineColor={theme.colors.primary}
          activeUnderlineColor={theme.colors.primary}
          theme={{ colors: { text: '#FFFFFF', placeholder: '#A1A1A1', primary: theme.colors.primary } }}
        />

        <Button mode="contained" onPress={buscarCep} disabled={loading} style={{ marginBottom: 16 }}>
          Buscar CEP
        </Button>

        {loading && (
          <Card style={{ ...cardStyle, padding: 16 }}>
            <ActivityIndicator animating={true} size="large" color={theme.colors.primary} />
            <Text style={{ marginTop: 8, textAlign: 'center', color: '#ffffff' }}>Carregando...</Text>
          </Card>
        )}

        {error !== '' && (
          <Card style={{ ...cardStyle, backgroundColor: '#2a0008', padding: 12 }}>
            <Text style={{ color: '#ffbdbd', textAlign: 'center' }}>{error}</Text>
          </Card>
        )}

        {address.logradouro !== '' && (
          <Card style={cardStyle}>
            <Card.Title
              title="Endereço Radical"
              titleStyle={textStyle}
              left={(props) => <Avatar.Icon {...props} icon="home" />}
            />
            <Card.Content>
              <TextInput
                label="Logradouro"
                mode="outlined"
                value={address.logradouro}
                onChangeText={(text) => setAddress((prev) => ({ ...prev, logradouro: text }))}
                style={{ marginBottom: 12, backgroundColor: '#121212', borderColor: theme.colors.primary }}
                textColor="#FFFFFF"
                outlineColor={theme.colors.primary}
                activeUnderlineColor={theme.colors.primary}
                theme={{ colors: { text: '#FFFFFF', placeholder: '#A1A1A1' } }}
              />

              <TextInput
              
                label="Bairro"
                mode="outlined"
                value={address.bairro}
                onChangeText={(text) => setAddress((prev) => ({ ...prev, bairro: text }))}
                style={{ marginBottom: 12, backgroundColor: '#121212', borderColor: theme.colors.primary }}
                textColor="#FFFFFF"
                outlineColor={theme.colors.primary}
                activeUnderlineColor={theme.colors.primary}
                theme={{ colors: { text: '#FFFFFF', placeholder: '#A1A1A1' } }}
              />

              <TextInput
                label="Cidade"
                mode="outlined"
                value={address.localidade}
                onChangeText={(text) => setAddress((prev) => ({ ...prev, localidade: text }))}
                style={{ marginBottom: 12, backgroundColor: '#121212', borderColor: theme.colors.primary }}
                textColor="#FFFFFF"
                outlineColor={theme.colors.primary}
                activeUnderlineColor={theme.colors.primary}
                theme={{ colors: { text: '#FFFFFF', placeholder: '#A1A1A1' } }}
              />

              <Menu
                visible={estadoMenuVisible}
                onDismiss={() => setEstadoMenuVisible(false)}
                anchor={
                  <Button
                    mode="outlined"
                    onPress={() => setEstadoMenuVisible(true)}
                    style={{
                      marginBottom: 12,
                      backgroundColor: '#121212',
                      borderColor: theme.colors.primary,
                      borderWidth: 1,
                      borderRadius: 4,
                      alignSelf: 'stretch',
                    }}
                    contentStyle={{ flexDirection: 'row', justifyContent: 'flex-start', paddingVertical: 6, paddingHorizontal: 12, alignItems: 'center' }}
                    labelStyle={{ color: '#FFFFFF', textAlign: 'left' }}
                    uppercase={false}
                    textColor="#FFFFFF"
                  >
                    {address.uf ? `${address.uf} — ${estados.find(e => e.value === address.uf)?.label || ''}` : 'Estado'}
                  </Button>
                }
              >
                {estados.map((est) => (
                  <Menu.Item
                    key={est.value}
                    onPress={() => {
                      setAddress((prev) => ({ ...prev, uf: est.value }));
                      setEstadoMenuVisible(false);
                    }}
                    title={`${est.label} (${est.value})`}
                  />
                ))}
              </Menu>
            </Card.Content>
            <Card.Content>
              <TextInput
                label="Número"
                mode="outlined"
                value={numero}
                onChangeText={setNumero}
                keyboardType="numeric"
                style={{ marginBottom: 12, backgroundColor: '#121212', borderColor: theme.colors.primary }}
                textColor="#FFFFFF"
                outlineColor={theme.colors.primary}
                activeUnderlineColor={theme.colors.primary}
                theme={{ colors: { text: '#FFFFFF', placeholder: '#A1A1A1' } }}
              />
              <TextInput
                label="Complemento"
                mode="outlined"
                value={address.complemento}
                onChangeText={(text) => setAddress((prev) => ({ ...prev, complemento: text }))}
                style={{ marginBottom: 12, backgroundColor: '#121212', borderColor: theme.colors.primary }}
                textColor="#FFFFFF"
                outlineColor={theme.colors.primary}
                activeUnderlineColor={theme.colors.primary}
                theme={{ colors: { text: '#FFFFFF', placeholder: '#A1A1A1' } }}
              />
            </Card.Content>
          </Card>
        )}

        <Portal>
          <Modal visible={false} onDismiss={() => {}} contentContainerStyle={{ padding: 20 }}>
            <Text>Modal de exemplo.</Text>
          </Modal>
        </Portal>

        <StatusBar style="auto" />
      </ScrollView>
    </PaperProvider>
  );
}

