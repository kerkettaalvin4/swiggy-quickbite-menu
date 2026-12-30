import { NavigationContainer, type NavigatorScreenParams } from '@react-navigation/native';
import { createBottomTabNavigator, type BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import RestaurantMenuScreen from '../screens/RestaurantMenuScreen';
import DishDetailsScreen from '../screens/DishDetailsScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import CartScreen from '../screens/CartScreen';
import type { Dish, Restaurant } from '../types/menu';
import { useCart } from '../state/CartContext';

type HomeStackParamList = {
  RestaurantList: undefined;
  RestaurantMenu: { restaurant: Restaurant };
  DishDetails: { restaurant: Restaurant; dish: Dish };
};

type RootTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList> | undefined;
  Favourites: undefined;
  Cart: undefined;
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
          <HomeScreen
            onOpenRestaurant={(restaurant) => navigation.navigate('RestaurantMenu', { restaurant })}
            onViewCart={() => navigation.getParent()?.navigate('Cart' as never)}
          />
        )}
      />
      <HomeStack.Screen
        name="RestaurantMenu"
        options={({ route }) => ({ title: route.params.restaurant.name })}
        component={({ route, navigation }: NativeStackScreenProps<HomeStackParamList, 'RestaurantMenu'>) => (
          <RestaurantMenuScreen
            restaurant={route.params.restaurant}
            onOpenDish={(dish) => navigation.navigate('DishDetails', { restaurant: route.params.restaurant, dish })}
            onViewCart={() => navigation.getParent()?.navigate('Cart' as never)}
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

function FavouritesTabScreen({ navigation }: BottomTabScreenProps<RootTabParamList, 'Favourites'>) {
  return (
    <FavouritesScreen
      onOpenRestaurant={(restaurant) => navigation.navigate('Home', { screen: 'RestaurantMenu', params: { restaurant } })}
    />
  );
}

export default function AppNavigator() {
  const { itemCount } = useCart();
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
        <Tab.Screen
          name="Home"
          component={HomeStackNavigator}
          options={{
            headerShown: false,
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Favourites"
          component={FavouritesTabScreen}
          options={{
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons name={focused ? 'heart' : 'heart-outline'} size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            title: 'Your cart',
            tabBarBadge: itemCount > 0 ? itemCount : undefined,
            tabBarBadgeStyle: { backgroundColor: '#f26a21' },
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons name={focused ? 'cart' : 'cart-outline'} size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: '#fff7f1' },
  headerTitle: { color: '#292321', fontWeight: '700' },
  tabBar: { backgroundColor: '#ffffff' },
  tabLabel: { fontSize: 12, fontWeight: '600' },
});
