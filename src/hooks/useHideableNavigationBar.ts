import { useState, useRef, useCallback } from "react";
import { Animated, LayoutChangeEvent } from "react-native";

export function useHideableNavigationBar(
  defaultAppBarHeight = 48,
  defaultNavHeight = 0,
) {
  const [appBarHeight, setAppBarHeight] = useState(defaultAppBarHeight);
  const [navHeight, setNavHeight] = useState(defaultNavHeight);
  const [isNavigationVisible, setIsNavigationVisible] = useState(true);

  const scrollY = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const contentPadding = useRef(
    new Animated.Value(defaultAppBarHeight + defaultNavHeight + 16),
  ).current;

  const lastScrollY = useRef(0);

  // Callbacks for layout events
  const onAppBarLayout = useCallback((e: LayoutChangeEvent) => {
    setAppBarHeight(e.nativeEvent.layout.height);
  }, []);
  const onNavLayout = useCallback((e: LayoutChangeEvent) => {
    setNavHeight(e.nativeEvent.layout.height);
  }, []);

  // Scroll handling
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: false,
      listener: (event: any) => {
        const currentScrollY = event.nativeEvent.contentOffset.y;
        if (currentScrollY <= 0) {
          setIsNavigationVisible(true);
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(contentPadding, {
              toValue: appBarHeight + navHeight + 16,
              duration: 300,
              useNativeDriver: false,
            }),
          ]).start();
          lastScrollY.current = 0;
          return;
        }

        const scrollDelta = currentScrollY - lastScrollY.current;
        if (scrollDelta > 25 && isNavigationVisible) {
          setIsNavigationVisible(false);
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: -navHeight,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(contentPadding, {
              toValue: appBarHeight + 16,
              duration: 300,
              useNativeDriver: false,
            }),
          ]).start();
        } else if (scrollDelta < -25 && !isNavigationVisible) {
          setIsNavigationVisible(true);
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(contentPadding, {
              toValue: appBarHeight + navHeight + 16,
              duration: 300,
              useNativeDriver: false,
            }),
          ]).start();
        }

        lastScrollY.current = currentScrollY;
      },
    },
  );

  return {
    appBarHeight,
    navHeight,
    isNavigationVisible,
    translateY,
    contentPadding,
    handleScroll,
    onAppBarLayout,
    onNavLayout,
  };
}
