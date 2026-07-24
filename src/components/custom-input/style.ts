import {StyleSheet} from 'react-native';
import COLORS from '../../constants/colors';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 50,
    backgroundColor: COLORS.WHITE,
  },

  input: {
    flex: 1,
    color: COLORS.BLACK,
    fontSize: 16,
  },

  iconContainer: {
    marginLeft: 10,
  },
});

export default styles;