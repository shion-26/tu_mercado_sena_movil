import React, { useState } from 'react'
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native'

type CardProps = {
    imageSource: ImageSourcePropType
    title: string
    subtitle?: string
    onCardPress: () => void
    onFavouritePress?: (favourite: boolean) => void
    initialFavourite?: boolean
    style?: ViewStyle
}

const Card: React.FC<CardProps> = ({
    imageSource,
    title,
    subtitle,
    onCardPress,
    onFavouritePress,
    initialFavourite = false,
    style
}) => {
    const [favourite, setIsFavourite] = useState(initialFavourite);
    
    const handleFavourite = () => {
        const newFav = !favourite;
        setIsFavourite(newFav);
        if (onFavouritePress) onFavouritePress(newFav);
    };

    return (
        <Pressable style={[styles.cardContainer, style]} onPress={onCardPress}>
            <Image source={imageSource} style={styles.image} />

            <View style={styles.textContainer}>
            <Text style={styles.title}>{title}</Text>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>


            <TouchableOpacity style={styles.favouriteButton} onPress={handleFavourite}>
                <Text style={{ fontSize: 22 }}>{favourite ? '♥' : '♡'}</Text>
            </TouchableOpacity>
        </Pressable>
    );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#ffff',
    borderRadius: 10,
    overflow: 'hidden',
    margin: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  image: {
    width: '100%',
    height: 160,
  },
  textContainer: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  favouriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
});


export default Card