import { useCallback, useState } from "react";
import { FlatList, Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { figures } from "../../modules/onBoarding/assets";
import { COLORS } from "../../utils/colors";
import { vw } from "../../utils/dimensions";

export const Dropdown = ({placeholder,
    options,
    value,
    onSelect,
    disabled = false
})=>{
    const [visible, setVisible] = useState(false);

    const selectedOption = options.find((item) => item.value === value)

    const handleDropdownPress = useCallback(()=>{
        setVisible(prev=>!prev);
    },[])

    const handleVisible = useCallback(()=>{
        setVisible(prev=>!prev)
    },[])

    const keyExtractor = useCallback((item)=>{
        return(
            item.value
        )
    },[])

    const handleOptionPress = useCallback((item)=>{
        onSelect(item)

    },[])

    const renderOption = useCallback(({item})=>{
        const isSelected = item.value === value
        return(
            <Pressable
            style={[styles.optionRow,isSelected && styles.selectedOptionRow,]}
            onPress={()=>{
                onSelect(item.value)
                setVisible(false)
            }}
            >
                <Text style={[styles.optionText,isSelected && styles.selectedOptionText,]}>
                    {item.label}
                </Text>
            </Pressable>
        )
    },[value,onSelect])

    return(
        <View >
            <Pressable
            disabled={disabled}
            style={[styles.field, disabled && styles.disabledField]}
            onPress={handleDropdownPress}
            >
                <Text
                numberOfLines={1}
                style={[styles.text, !selectedOption && styles.placeholder]}
                >
                    {selectedOption ? selectedOption.label : placeholder}
                </Text>
                <Text><Image source={figures.dropArrowIcon} style={styles.dropArrow}/></Text>
            </Pressable>
            <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={handleVisible}
            >
                <Pressable
                style={styles.backdrop}
                onPress={handleVisible}
                >
                    <View style={styles.bottomSheet}>
                        <Text style={styles.sheetTitle}>{placeholder}</Text>
                        <FlatList
                        data = {options}
                        keyExtractor={keyExtractor}
                        renderItem={renderOption}
                        />
                    </View>
                </Pressable>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
  field: {
    paddingHorizontal: vw(16),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.textInputBg,
    borderColor: COLORS.borderColor,
    borderWidth: vw(1),
    borderRadius: vw(10),
    height: vw(56)
  },
  disabledField: {
    opacity: 0.55,
  },
  text: {
    flex: 1,
    fontWeight: '700',
    fontSize: vw(16),
    color: COLORS.textInput,
    marginRight: vw(8),
  },
  placeholder: {
    color: COLORS.placeHolder,
  },
  dropArrow:{
    width: vw(12),
    height: vw(12),
    resizeMode: 'contain',
  },
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.bgModal,
    justifyContent: "flex-end",
  },
  bottomSheet: {
    maxHeight: "50%",
    backgroundColor: COLORS.White,
    borderTopLeftRadius: vw(20),
    borderTopRightRadius: vw(20),
    paddingTop: vw(10),
    paddingBottom: vw(24),
  }, 
  sheetTitle: {
    fontSize: vw(15),
    fontWeight: "600",
    color: COLORS.modalTitel,
    paddingHorizontal: vw(20),
    paddingVertical: vw(12),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.sheetTitle,
  },
  optionRow: {
    paddingHorizontal: vw(20),
    paddingVertical: vw(15),
  },
  selectedOptionRow: {
    backgroundColor: COLORS.selected,
  },
  optionText: {
    fontWeight: '700',
    fontSize: vw(16),
    color: COLORS.textInput,
  },
  selectedOptionText: {
    fontWeight: "600",
  },
})