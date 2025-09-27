import React from 'react'
import CountdownTimer from './CountdownTimer'
import UserDashboard from './Userdashboard'
import LinkreferralCode from './Linkreferralcopy'
import ViewActivities from './Viewactivities'

const HomePage: React.FC = () => {
  return (
    <>
      <CountdownTimer/>
      <UserDashboard/>
      <LinkreferralCode/>
      <ViewActivities/>
    </>
  )
}

export default HomePage