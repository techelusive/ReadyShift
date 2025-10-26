#### Button component - doesn't gives us flexibility that's why we use touchable.

- for like when click on button we want something to display or alert then we use **onPress**

```js
{/* touchable */}
<TouchableOpacity style={styles.button} onPress={() => Alert.alert("Button Dab Gaya!!")}>
        <Text>Button</Text>
</TouchableOpacity>

{/* pressable */}
      <Pressable style={{padding: 10, backgroundColor: "red"}}>
        <Text>Press Me</Text>
      </Pressable>
    </SafeAreaView>
```

#### Safe Area View - It used to give some padding automatically in ios device bcz notch is present inside them.

- So, in place of **view** use **SafeAreaView**

```js
<SafeAreaView>
  <View></View>
  <View></View>
  <View></View>
</SafeAreaView>
```

### Styling

- **align** is for **vertical** and **justify** is for **horizontal**.
- In React-native we have to use the **camelCase**.
- In this we use combination of inline css and StyleSheet bcz StyleSheet only update in the initial phase that means when the app is start.

#### How to do theme based styling.

- We use **useColorScheme**

```js
const theme = useColorScheme()
console.log(theme, "theme")
const isDarkMode = theme === 'dark';

const backgroundColor = isDarkMode ? "black" : "white";
const textColor = isDarkMode ? "white" : "black";

return (
    <SafeAreaView style={[styles.container, {backgroundColor: backgroundColor}]}>
    <Text style={[styles.header, {color: textColor}]}>Hello GoodMorning</Text>
)

const styles = StyleSheet.create({
  container: {
    flex: 1, // space occupied by container
    justifyContent: "flex-start",  // Align content to the top
    alignItems: "center",          // Center horizontally
    backgroundColor: "red",
    padding: 20,
    paddingTop: 60,                // Optional: spacing from top
  },
});
```

---

#### flex properties

```js
// 1 + 2 + 3 = 6
// means box1 takes 1/6, box 2 2/6, and box3 takes 3/6

// if all the box occupy same space like 1,1,1
// means total sum = 3 so each box occupy i/3 space equally.
const styles = StyleSheet.create({
  container: {
    flex: 1, // container means whole page space
    backgroundColor: 'black',
    flexDirection: 'row',
  },
  box1: {
    flex: 1, // space occupied by box1
    backgroundColor: 'orange',
  },
  box2: {
    flex: 1, // space occupied by box2
    backgroundColor: 'white',
  },
  box3: {
    flex: 1, // space occupied by box3
    backgroundColor: 'green',
  },
});
```

### Scrolling

#### for scrolling we have 2 properties

1. ScrollView
2. FlatList

##### ScrollView

- For this we have a separate property for styling called **contentContainerStyle**.

```js
<ScrollView
  contentContainerStyle={{ gap: 10 }}
  horizontal // it makes it to display horizontal.
  style={styles.container}
/>
```

```tsx
<ScrollView
  contentContainerStyle={{ gap: 10 }}
  horizontal
  style={styles.container}
>
  <View style={styles.box1} />
  <View style={styles.box2} />
  <View style={styles.box3} />
  <View style={styles.box4} />
  <View style={styles.box5} />
  <View style={styles.box6} />
  <View style={styles.box7} />
  <View style={styles.box8} />
  <View style={styles.box9} />
  <View style={styles.box10} />
  <View style={styles.box11} />
  <View style={styles.box12} />
</ScrollView>
```

##### FlatList

- Jitna item hai utna hi item render hoga jo hamari memory effifcient, app efficient badhata hai, that's why we use **FlatList** instead of **ScrollView**.
- It improves performance better than **FlatList**.
- Suppose i create dummy data and i want to apply scroll on that dummy data only not whole component so here we use flatlist.

```tsx
<FlatList
  //kis data ke upar humein flatlist lagani hai
  data={students}
  //kis item ko render karwana hai
  renderItem={({ item }) => (
    <View style={styles.card}>
      <Image
        style={{ width: 50, height: 50, borderRadius: 50 }}
        source={{ uri: item.photo }}
      />
      <Text style={styles.name}>{item.name}</Text>
    </View>
  )}
  // to identify item uniqely use key
  keyExtractor={item => item.id}
  // for gap we use itemSeparatorComponent
  ItemSeparatorComponent={<View style={{ height: 10 }} />}
  // to make 3 columns
  numColumns={2}
  //  to make space at column
  columnWrapperStyle={{ gap: 10 }}
  // when we want to re-render item on a particular change we write it inside the extra data
  extraData={}
/>
```

##### Difference b/w FlatList and ScrollView

- Suppose i have to display some thousands of data

1. **_ScrollView_** - It renders all the thousands of data together in the memory which will affect our app performance means it slower downs the performance, efficiency and memory when we render thousands of data together in the memory.

---

### Handling User Input

- For handle the user input we use **TextInput**.
- Inside **TextInput** we have some properties.

```js
export default function HomeScreen() {
  const [text, setText] = useState('');
  const [submitText, setSubmitText] = useState('');

  const handleSubmit = () => {
    setSubmitText(text);
    setText('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Hey</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter text here..."
        value={text}
        // onChangeText={(newText) => setText(newText)}
        onChangeText={setText} // no need to write long function like above
        // multiline use for hide the long lines or paragraphs.
        multiline
        numberOfLines={1}
      />
      <Text numberOfLines={1}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis,
        quasi velit quos distinctio veniam rerum temporibus magni pariatur
        maxime. Voluptatibus dolorum earum veniam impedit saepe dolore eaque
        error, nobis dignissimos.
      </Text>

      <Button title="submit" onPress={handleSubmit}></Button>
      {submitText ? <Text>Result: {submitText}</Text> : null}
      {/* {submitText && (
        <Text>Result:{submitText}</Text>
      )} */}
    </SafeAreaView>
  );
}
```

##### The onChangeText

- callback is designed to directly pass the updated value to the handler as a parameter, so there's no need to extract it from an event object.

```js
// onChangeText={(newText) => setText(newText)}
onChangeText = { setText }; // no need to write long function like above
```

##### multiline

- multiline use for hide the long lines or paragraphs.

```js
        multiline
        numberOfLines={1}
      />
      <Text numberOfLines={1}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis,
        quasi velit quos distinctio veniam rerum temporibus magni pariatur
        maxime. Voluptatibus dolorum earum veniam impedit saepe dolore eaque
        error, nobis dignissimos.
      </Text>
```

##### Keyboard Type

- Isme hum user ko bata sakte hain ki humein user se kya chaiye like ex - num, email, name , age etc....

---

## Navigation

- There are 3 types of navigation:

1. **Stack**
2. **Tab**
3. **Drawer**

##### Stack

- import **createNativeStackNavigator()**.
- import **NavigationContainer**
- Create a separate function called StackNavigator inside the Layout.tsx
- After that put this StackNavigator function inside an Layout function bcz that's the component is called not StackNavigator called.

###### In the below code order of screen matters screen is open serial wise if you want to see Search screen first then you have to put it at top.

```tsx
// step 1
const Stack = createNativeStackNavigator();
const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Search" component={Search} />
    </Stack.Navigator>
  );
};

// step 2
export default function Layout() {
  return (
    <NavigationContainer>
      <StackNavigator />
    </NavigationContainer>
  );
}

// step 3 for navigate
// take a prop called [navigation] and write [navigation.navigate] inside the [onPress].
const Home = () => {
  const navigation = useNavigation();
  return (
    <View
      style={{
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Button title="Profile" onPress={() => navigation.navigate('Profile')} />
    </View>
  );
};
```

##### How to send data from one screen to another screen ?

- for transfer data we have to create an object inside the onPress

```tsx
// sending the data
<Button
  title="Profile"
  onPress={() => onPress={() => {navigation.navigate('Profile', { id: 1, name: "Rohit"})}}
/>;

// recieving the data
// data is present inside the [route] & inside the route it is present in [route.params]
const Profile = ({ route }) => {
  const navigation = useNavigation();

  // for getting the data which is send by the Home screen.
  const { id, name } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Profile</Text>
      <Text style={styles.text}>name: {name}</Text>
      <Text style={styles.text}>id: {id}</Text>
      <Button title="Search" onPress={() => navigation.navigate("Search")} />
    </View>
  )
}
```

##### Tab

```tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Profile" component={Profile} />
      <Tab.Screen name="Search" component={Search} />
    </Tab.Navigator>
  );
};

export default function Layout() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}
```

---

### Multiselect chips

Explanation of the **toggle logic** for multi-select chips:

### **Goal:**

To maintain a list of selected items that updates correctly when a user taps a chip:

- If the tapped item is **not yet selected**, it should be **added** to the list.
- If the tapped item **is already selected**, it should be **removed** from the list.

---

### Step-by-step breakdown:

1. **Identify if the item is already selected**

   - The current selection is stored in an array called `selectedItems`.
   - Use the JavaScript method `.includes()` to check if the tapped item exists in `selectedItems`.

   ```js
   selectedItems.includes(item);
   ```

- This returns `true` if the item is already selected, or `false` if it’s not.

---

2. **If the item is already selected — remove it**

   - When the item is selected and the user taps it again, we want to **remove** it from the selection.
   - We use the `.filter()` method to create a **new array** excluding the tapped item.

   ```js
   selectedItems.filter(i => i !== item);
   ```

   - `.filter()` goes through each element `i` in `selectedItems` and only keeps those where `i` is **not equal** to the tapped item.
   - This effectively removes the tapped item.
   - We then update the state with this new filtered array.

---

3. **If the item is not selected — add it**

   - When the item is not selected and the user taps it, we want to **add** it to the selection.
   - We use the **spread operator** (`...`) to create a new array that includes all previously selected items plus the newly selected item at the end.

   ```js
   [...selectedItems, item];
   ```

   - This creates a **new array** combining the old selected items with the new one.
   - We then update the state with this new array.

---

### Why create a new array each time?

- In React (and React Native), **state should be immutable**.
- That means you shouldn’t modify the existing `selectedItems` array directly.
- Instead, always create a **new array** to trigger proper updates and re-rendering.
- Both `.filter()` and the spread operator help you do that cleanly.

---

### Putting it all together:

```js
const toggleItem = item => {
  if (selectedItems.includes(item)) {
    // Item already selected → remove it
    setSelectedItems(selectedItems.filter(i => i !== item));
  } else {
    // Item not selected → add it
    setSelectedItems([...selectedItems, item]);
  }
};
```

---

### Summary:

- **Check presence** of the item in the current selection.
- **Remove** the item if it’s there (using `filter`).
- **Add** the item if it’s not (using spread operator).
- Always **update state immutably** to ensure UI updates correctly.

```

```
