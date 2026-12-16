// Horizontal en los dos sentidos: se puede girar el móvil 180° y la pantalla le sigue.
const { withAndroidManifest, AndroidConfig } = require('expo/config-plugins');

module.exports = function withSensorLandscape(config) {
  return withAndroidManifest(config, (cfg) => {
    const activity = AndroidConfig.Manifest.getMainActivityOrThrow(cfg.modResults);
    activity.$['android:screenOrientation'] = 'sensorLandscape';
    return cfg;
  });
};
