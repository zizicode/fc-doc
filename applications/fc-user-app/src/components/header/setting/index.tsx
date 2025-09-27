import React from 'react';
import './setting.scss';
import { useUserStore } from '../../../store';

import { IoMdNotifications } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";

const HeaderSetting: React.FC = () => {
  const user = useUserStore((state) => state.data.user);
  const first_letter_full_name = user?.full_name.charAt(0) || 'N';
  return (
    <div className='setting-header'>
        <button><IoMdSettings/></button>
        <button><IoMdNotifications/></button>
        <div className="avatar">
            {first_letter_full_name}
        </div>
        <div className="t-name_user">
          <span>{user?.full_name || 'name user'}</span>
          <span>@{user?.username || 'username'}</span>
        </div>
    </div>
  )
}

export default HeaderSetting