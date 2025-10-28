import React, { useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const { width } = Dimensions.get('window');

const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const indicatorPosition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(indicatorPosition, {
      toValue: state.index * (width / state.routes.length),
      useNativeDriver: true,
    }).start();
  }, [state.index]);

  const icons: Record<string, string> = {
    Home: 'home',
    Profile: 'person',
    Settings: 'settings',
    Feed: 'rss-feed',
  };

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : typeof options.title === 'string'
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={index}
            onPress={onPress}
            style={styles.tab}
            activeOpacity={0.8}>
            <MaterialIcons
              name={icons[route.name] || 'circle'}
              size={22}
              color={isFocused ? '#000' : '#888'}
              style={styles.icon}
            />
            <Text style={[styles.label, isFocused && styles.activeLabel]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}

      <Animated.View
        style={[
          styles.indicator,
          {
            width: width / state.routes.length,
            transform: [{ translateX: indicatorPosition }],
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#c8d0d5ff2d5ff',
    elevation: 3,
    borderTopWidth: 1,
    borderColor: '#dbc6c6ff',
    position: 'relative',
    borderTopRightRadius:20,
    borderTopLeftRadius:20
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  icon: {
    marginBottom: 3,
  },
  label: {
    fontSize: 13,
    color: '#888',
  },
  activeLabel: {
    color: '#000',
    fontWeight: 'bold',
  },
  indicator: {
    height: 3,
    backgroundColor: '#000',
    position: 'absolute',
    bottom: 0,
    borderRadius: 2,
  },
});

export default CustomTabBar;
