import { NativeTabs } from 'expo-router/native-tabs';

import { Palette } from '@/constants/palette';

export default function TabLayout() {
  return (
    <NativeTabs
      backgroundColor={Palette.paper}
      indicatorColor={Palette.goldSoft}
      labelStyle={{ color: Palette.muted, selected: { color: Palette.navy } }}
      labelVisibilityMode="labeled">
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Inicio</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house" md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="niveles">
        <NativeTabs.Trigger.Label>Niveles</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="graduationcap" md="school" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="jugar">
        <NativeTabs.Trigger.Label>Juegos</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="gamecontroller" md="sports_esports" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="material">
        <NativeTabs.Trigger.Label>Temas</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="photo" md="image" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="ajustes">
        <NativeTabs.Trigger.Label>Ajustes</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="gearshape" md="settings" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
