import { useLocation } from 'react-router-dom';

export const useReferralCode = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const ref = params.get('ref');
  return ref;
};
