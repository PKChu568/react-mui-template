import { styled } from '@mui/material/styles';
import PhoneInput from 'react-phone-number-input';

export const StyledPhoneInput = styled(PhoneInput)(({ theme }) => ({
  '&.PhoneInput': {
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
  },
  '& .PhoneInputCountry': {
    position: 'absolute',
    left: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 1,
    display: 'flex',
    alignItems: 'center',
  },
  '& .PhoneInputCountryIcon': {
    width: '24px',
    height: '18px',
    borderRadius: '2px',
    overflow: 'hidden',
  },
  '& .PhoneInputCountryIconImg': {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  '& .PhoneInputCountrySelectArrow': {
    marginLeft: '4px',
    width: '8px',
    height: '8px',
    borderStyle: 'solid',
    borderColor: theme.palette.text.secondary,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: '1.5px',
    borderBottomWidth: '1.5px',
    transform: 'rotate(45deg)',
    opacity: 0.7,
  },
  '& .PhoneInputCountrySelect': {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0,
    cursor: 'pointer',
    zIndex: 2,
    '&:focus + .PhoneInputCountryIcon': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: '2px',
      borderRadius: '2px',
    },
  },
  '& .PhoneInputInput': {
    width: '100%',
    padding: '10px 14px 10px 70px',
    fontSize: '14px',
    border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.23)' : theme.palette.grey[300]}`,
    borderRadius: '8px',
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
    outline: 'none',
    transition: 'border-color 0.2s',
    '&:hover': {
      borderColor: theme.palette.grey[400],
    },
    '&:focus': {
      borderColor: theme.palette.primary.main,
    },
    '&::placeholder': {
      color: theme.palette.text.secondary,
      opacity: 0.7,
    },
  },
}));

export default StyledPhoneInput;
