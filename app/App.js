// Rebufo · app Android de pruebas.
// Abre el juego desde la web (GitHub Pages) a pantalla completa y en horizontal.
// Cada cambio que se sube a la web se ve al cerrar y abrir la app, sin reinstalar.
import { useEffect, useRef, useState } from 'react';
import { BackHandler, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationBar } from 'expo-navigation-bar';
import { useKeepAwake } from 'expo-keep-awake';
import { WebView } from 'react-native-webview';

const GAME_URL = 'https://jorge7cm.github.io/rebufo/';
const GAME_ORIGIN = 'https://jorge7cm.github.io';
const BG = '#15171c';

function SinConexion({ onRetry }) {
  return (
    <View style={styles.error}>
      <Text style={styles.errorTitle}>Sin conexión</Text>
      <Text style={styles.errorText}>Rebufo necesita internet para cargar el juego.</Text>
      <Pressable style={styles.button} onPress={onRetry}>
        <Text style={styles.buttonText}>Reintentar</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  useKeepAwake();
  const web = useRef(null);
  const canGoBack = useRef(false);
  const [key, setKey] = useState(0);

  // Botón «atrás» de Android: vuelve atrás dentro del juego si se puede.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack.current && web.current) {
        web.current.goBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <NavigationBar hidden />
      <WebView
        key={key}
        ref={web}
        source={{ uri: GAME_URL }}
        style={styles.web}
        containerStyle={styles.web}
        originWhitelist={['https://*', 'about:*', 'blob:*', 'data:*']}
        javaScriptEnabled
        domStorageEnabled
        cacheEnabled
        cacheMode="LOAD_NO_CACHE"
        textZoom={100}
        setBuiltInZoomControls={false}
        overScrollMode="never"
        bounces={false}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback
        setSupportMultipleWindows={false}
        applicationNameForUserAgent="RebufoApp/0.1"
        onNavigationStateChange={(s) => {
          canGoBack.current = s.canGoBack;
        }}
        onShouldStartLoadWithRequest={(req) => {
          // El juego se queda dentro; cualquier otro enlace se abre en el navegador.
          const url = req.url || '';
          if (!req.isTopFrame || url.startsWith(GAME_ORIGIN + '/') || /^(about|blob|data):/.test(url)) {
            return true;
          }
          Linking.openURL(url).catch(() => {});
          return false;
        }}
        onRenderProcessGone={() => setKey((k) => k + 1)}
        renderError={() => <SinConexion onRetry={() => setKey((k) => k + 1)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  web: { flex: 1, backgroundColor: BG },
  error: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: BG,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorTitle: { color: '#ffcf3f', fontSize: 28, fontWeight: '900', fontStyle: 'italic', marginBottom: 8 },
  errorText: { color: '#e8ecf5', fontSize: 16, marginBottom: 20, textAlign: 'center' },
  button: { backgroundColor: '#ffcf3f', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 10 },
  buttonText: { color: '#15171c', fontSize: 18, fontWeight: '800' },
});
