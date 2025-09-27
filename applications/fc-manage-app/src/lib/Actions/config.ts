import type { ButtonProps } from './type';
import PlanButtons  from '../../pages/Planes/plans.buttons';
import HomeButtons from '../../pages/Home/home.buttons';
import UsersButtons from '../../pages/Users/users.buttons';
import CampusButtons from '../../pages/Campus/Modulos/campus.buttons';
import { VideoButtons } from '../../pages/Campus/Videos/videos.buttons';

export enum ActionType {
    PLANS = "PLANS",
    ACTIVITY = "ACTIVITY",
    USER = "USER",
    CAMPUS  = "CAMPUS",
    VIDEOS_CAMPUS = "VIDEOS_CAMPUS",
    // MODULOS_CAMPUS = "VIDEOS_CAMPUS"

}

export const ActionConfig: Record<ActionType, ButtonProps[]> =  {
    [ActionType.PLANS]: PlanButtons,
    [ActionType.ACTIVITY]: HomeButtons,
    [ActionType.USER]: UsersButtons,
    [ActionType.CAMPUS]: CampusButtons,
    [ActionType.VIDEOS_CAMPUS]: VideoButtons
}