import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import RestaurantMenuScreen from '../screens/RestaurantMenuScreen';
import DishDetailsScreen from '../screens/DishDetailsScreen';
import type { Dish, Restaurant } from '../types/menu';

type RootTabParamList = {
  Home: undefined;
  Favourites: undefined;
  Cart: undefined;
};

type HomeStackParamList = {
  RestaurantList: undefined;
  RestaurantMenu: { restaurant: Restaurant };
  DishDetails: { restaurant: Restaurant; dish: Dish };
};

const Tab = createBottomTabNavigator<RootTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
        headerTintColor: '#292321',
      }}
    >
      <HomeStack.Screen
        name="RestaurantList"
        options={{ title: 'QuickBite' }}
        component={({ navigation }: NativeStackScreenProps<HomeStackParamList, 'RestaurantList'>) => (
          <HomeScreen onOpenRestaurant={(restaurant) => navigation.navigate('RestaurantMenu', { restaurant })} />
        )}
      />
      <HomeStack.Screen
        name="RestaurantMenu"
        options={({ route }) => ({ title: route.params.restaurant.name })}
        component={({ route, navigation }: NativeStackScreenProps<HomeStackParamList, 'RestaurantMenu'>) => (
          <RestaurantMenuScreen
            restaurant={route.params.restaurant}
            onOpenDish={(dish) => navigation.navigate('DishDetails', { restaurant: route.params.restaurant, dish })}
          />
        )}
      />
      <HomeStack.Screen
        name="DishDetails"
        options={({ route }) => ({ title: route.params.dish.name })}
        component={({ route }: NativeStackScreenProps<HomeStackParamList, 'DishDetails'>) => (
          <DishDetailsScreen restaurant={route.params.restaurant} dish={route.params.dish} />
        )}
      />
    </HomeStack.Navigator>
  );
}

function PlaceholderScreen({ title, message }: { title: string; message: string }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

function FavouritesScreen() {
  return <PlaceholderScreen title="Favourites" message="Your saved restaurants will appear here." />;
}

function CartScreen() {
  return <PlaceholderScreen title="Your cart" message="Your selected dishes will appear here." />;
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: styles.header,
          headerTitleStyle: styles.headerTitle,
          tabBarActiveTintColor: '#f26a21',
          tabBarInactiveTintColor: '#777777',
          tabBarLabelStyle: styles.tabLabel,
          tabBarStyle: styles.tabBar,
        }}
      >
        <Tab.Screen name="Home" component={HomeStackNavigator} options={{ headerShown: false }} />
        <Tab.Screen name="Favourites" component={FavouritesScreen} />
        <Tab.Screen name="Cart" component={CartScreen} options={{ title: 'Your cart' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: '#fff7f1' },
  headerTitle: { color: '#292321', fontWeight: '700' },
  tabBar: { backgroundColor: '#ffffff' },
  tabLabel: { fontSize: 12, fontWeight: '600' },
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fffaf6',
  },
  title: { color: '#292321', fontSize: 26, fontWeight: '700', marginBottom: 8 },
  message: { color: '#68615d', fontSize: 16, textAlign: 'center' },
});
