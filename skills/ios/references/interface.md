# Interface

What belongs to glass, brand colour, type and corners is in `rulebook:look`, native.md. Here: how to build it.

### IOS-UI-01 · Bars come from the system · MUST
Navigation in `NavigationStack`, `NavigationSplitView` or `TabView`, actions in `.toolbar`. Only these get glass, the overflow menu, the scroll edge effect and the vertical bar of iPhone Duo. No API gives any of that to a self-built bar.
```swift
// Don't
ZStack(alignment: .bottom) { RouteView(); HStack { PlanButton(); FilterButton() }.background(.bar) }
// Do
RouteView().toolbar { ToolbarItem(placement: .bottomBar) { Button("Filter", systemImage: "line.3.horizontal.decrease", action: filter) } }
```

### IOS-UI-02 · No ground of your own behind bars and sheets · MUST
Backgrounds and blurs from the time before iOS 26 lie on top of the glass and break it. Remove them. If text below a bar is hard to read, use `scrollEdgeEffectStyle`, not a coloured strip.
```swift
// Don't
.toolbarBackground(.white, for: .navigationBar).toolbarBackgroundVisibility(.visible, for: .navigationBar)
// Do
.scrollEdgeEffectStyle(.hard, for: .top) // only where the automatic edge is not enough
```

### IOS-UI-03 · Own glass: button style first, then one container · SHOULD
`.buttonStyle(.glass)` or `.glassProminent` covers nearly everything. For a floating control of your own: all pieces in one `GlassEffectContainer`, `glassEffect` as the last modifier, `.interactive()` if it can be tapped. Many effects outside a container cost frames.
```swift
// Don't
ForEach(tools) { ToolButton($0).glassEffect().padding() }
// Do
GlassEffectContainer(spacing: 12) {
    HStack(spacing: 12) { ForEach(tools) { ToolButton($0).glassEffect(.regular.interactive()) } }
}
```

### IOS-UI-04 · Toolbar items by meaning · MUST
Placement says what the item is, not where it sits: `.cancellationAction`, `.confirmationAction`, `.primaryAction`. Always title plus symbol, because the vertical bar shows the symbol and the overflow menu the title. At most three groups, one prominent action, text and symbols never in the same group.
```swift
// Don't
ToolbarItem(placement: .navigationBarTrailing) { Image(systemName: "plus").onTapGesture(perform: add) }
// Do
ToolbarItem(placement: .primaryAction) { Button("Halt eintragen", systemImage: "plus", action: add) }
```

### IOS-UI-05 · Decide what overflows · SHOULD
Without a priority, items vanish into the system's menu from the end, however important they are. Give the frequent one and those with a status `.visibilityPriority(.high)`. Rare actions go straight into `ToolbarOverflowMenu` (iOS 27). No menu of your own with an ellipsis: it would become a menu inside the menu.
```swift
// Don't
Menu("Mehr", systemImage: "ellipsis") { ExportButton(); DeleteButton() }
// Do
ToolbarItem { Button("Neuer Besuch", systemImage: "square.and.pencil", action: add) }.visibilityPriority(.high)
ToolbarOverflowMenu { ExportButton(); DeleteButton() }
```

### IOS-UI-06 · Tabs are places · MUST
Tabs lead to areas, never trigger an action, and stay visible inside an area. One word and a filled symbol each, no more than five. Never hide or disable one: an empty area explains itself. Search gets its role, on wide windows the bar may become a sidebar.
```swift
// Don't
.tabItem { Label("Neu", systemImage: "plus") } // opens a form
// Do
TabView(selection: $area) {
    Tab("Strecke", systemImage: "point.topleft.down.to.point.bottomright.curvepath.fill", value: .route) { RouteArea() }
    Tab(value: .search, role: .search) { SearchArea() }
}.tabViewStyle(.sidebarAdaptable)
```

### IOS-UI-07 · Sheets have a way out · MUST
Cancel at the leading edge, done at the trailing edge, never done alone. Swiping down closes the sheet; with unsaved input it asks first. Only one sheet at a time. A sheet with two heights shows the grabber. Long work with several steps gets the full screen or a page instead.
```swift
// Don't
.sheet(isPresented: $open) { VisitForm(stop: stop!).interactiveDismissDisabled() }
// Do
.sheet(item: $stop) { VisitForm(stop: $0).presentationDetents([.medium, .large]).presentationDragIndicator(.visible) }
```

### IOS-UI-08 · Ask where the finger is · MUST
A choice after an intended action is a `confirmationDialog`, attached to the button that starts it: on iOS 26 and later it grows out of that button. An alert is for the unexpected. The destructive choice has its role and names what disappears. If undoing is possible, offer that instead of asking.
```swift
// Don't
NavigationStack { … }.alert("Bist du sicher?", isPresented: $asks) { Button("OK", action: delete) }
// Do
Button("Löschen", role: .destructive) { asks = true }
    .confirmationDialog("Besuch vom 12. Mai löschen?", isPresented: $asks, titleVisibility: .visible) {
        Button("Besuch löschen", role: .destructive, action: delete)
    }
```

### IOS-UI-09 · Size class, not device · MUST
iPad windows have any size, and an app allowed only upright still gets a wide window on the inner display of iPhone Duo. `UIRequiresFullScreen` no longer stops that with the iOS 27 SDK. Ask for `== .regular`, because the value can be `nil`. Selection and navigation path live above the branch, otherwise folding resets them.
```swift
// Don't
if UIDevice.current.userInterfaceIdiom == .pad { SplitArea() } else { StackArea() }
// Do
@Environment(\.horizontalSizeClass) private var width
@State private var path: [Stop] = [] // above the branch
var body: some View { if width == .regular { SplitArea(path: $path) } else { StackArea(path: $path) } }
```

### IOS-UI-10 · iPhone Duo without a special version · SHOULD
Outer display: wide and low, bars at the side. So every page that fits on one screen today must be able to scroll. Inner display: show one level more, such as list and detail, with the same functions as outside. Even number of columns, nothing important in the middle, small shifts instead of a new layout. For two parts that belong together there is `ArrangementView` (iOS 27.1), inside the navigation, never inside a `List` or `ScrollView`.
```swift
// Don't
VStack { Hero(); Spacer(); StartButton() } // the button falls off the outer display
// Do
ViewThatFits(in: .vertical) { Welcome(); ScrollView { Welcome() } }
```

### IOS-UI-11 · Edges · MUST
Only backgrounds, maps and pictures run below the bars. Text and controls stay inside the safe area without guessed distances. Own bars at the edge: `safeAreaBar` (iOS 26), which reserves the space and keeps the text below readable. Pictures next to a sidebar: `backgroundExtensionEffect()`, once per screen.
```swift
// Don't
ZStack(alignment: .bottom) { StopList(); StartBar().padding(.bottom, 34) }.ignoresSafeArea()
// Do
StopList().safeAreaBar(edge: .bottom) { StartBar() }
```

### IOS-UI-12 · Largest text, spoken text · MUST
From the accessibility sizes on, side by side becomes one below the other; nothing important is cut off. Every symbol button has a title, even if only VoiceOver reads it. A row that belongs together is read as one sentence. `Button`, not `onTapGesture`.
```swift
// Don't
Button(action: close) { Image(systemName: "xmark") }
// Do
Button("Schließen", systemImage: "xmark", action: close).labelStyle(.iconOnly)
let row = size.isAccessibilitySize ? AnyLayout(VStackLayout(alignment: .leading)) : AnyLayout(HStackLayout())
```

### IOS-UI-13 · The system's movement first · SHOULD
Opening something grows out of what was tapped, figures roll, symbols react. That looks expensive and costs one line each. Own animation only for the great moment. Look at both with reduced motion switched on.
```swift
// Don't
.transition(.asymmetric(insertion: .move(edge: .trailing).combined(with: .opacity), removal: .scale))
// Do
StopCard(stop).matchedTransitionSource(id: stop.id, in: space)   // in the list
StopPage(stop).navigationTransition(.zoom(sourceID: stop.id, in: space)) // at the destination
Text(km, format: .number).contentTransition(.numericText(value: km))
```

### IOS-UI-14 · The icon in layers · SHOULD
Built in Icon Composer: a plain ground and a few filled, overlapping shapes from SVG, 1024 px, square and without rounded corners. No text, no photo, no interface parts, no shine, shadow or blur of your own: the system adds these. Look at all six versions, also clear and tinted.
```text
Don't: one PNG with rounded corners, gradient, gloss and the app's name
Do: AppIcon.icon with ground, road and house as separate layers, checked in dark, clear and tinted
```
