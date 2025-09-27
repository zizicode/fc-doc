import React from 'react';
import { useAuthStore } from '../../../store/useAuthStore';
import { ActionType } from '../../../lib/Actions/config';
import { Table } from '../../../lib/Table';
import { VideosColumns } from './items.table';

const CampusVideos: React.FC = () => {
  let videos_modules = useAuthStore.getState().data?.campus?.videos ?? []
  return (
    <div>
      <Table type={ActionType.VIDEOS_CAMPUS} data={videos_modules} columns={VideosColumns}/>
    </div>
  )
}

export default CampusVideos