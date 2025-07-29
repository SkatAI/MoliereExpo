import React from "react";
import { ImageSourcePropType, Image } from "react-native";
import ImageViewing from "react-native-image-viewing";
import { useTheme, IconButton } from "react-native-paper";

interface ZoomableImageProps {
  imageSource: ImageSourcePropType;
  visible: boolean;
  onRequestClose: () => void;
}

export default function ZoomableImage({
  imageSource,
  visible,
  onRequestClose,
}: ZoomableImageProps) {
  const theme = useTheme();

  // Convert local image source to uri format
  const resolveAssetSource = Image.resolveAssetSource(imageSource);
  const images = [
    {
      uri: resolveAssetSource.uri,
    },
  ];

  const HeaderComponent = () => (
    <IconButton
      icon="close"
      iconColor={theme.colors.onSurface}
      size={24}
      onPress={onRequestClose}
      style={{
        position: "absolute",
        top: 44,
        right: 16,
        zIndex: 1,
        backgroundColor: theme.colors.surface,
      }}
    />
  );

  return (
    <ImageViewing
      images={images}
      imageIndex={0}
      visible={visible}
      onRequestClose={onRequestClose}
      swipeToCloseEnabled={true}
      doubleTapToZoomEnabled={true}
      backgroundColor={theme.colors.surface}
      FooterComponent={() => null}
      HeaderComponent={HeaderComponent}
    />
  );
}
