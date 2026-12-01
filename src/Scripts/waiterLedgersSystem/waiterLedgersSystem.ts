import { buildMembersTable, dayTipClickedHandler } from "./builder";
import { TableActionMode } from "./models" ;
import "./builders/tableActionsRadioButtons" ;
import { userData } from "../authorizationGuard";
import { TableActionsRadioButtons } from "./builders/tableActionsRadioButtons";



//  STATE VARIABLES modifed by /builders/tableActionsRadioButtons
export let currentActionMode : TableActionMode = TableActionMode.ConfirmPayment ;
export function setCurrentActionMode ( newMode: TableActionMode ) { currentActionMode = newMode ; }

export const tableActionsRadioButtons = new TableActionsRadioButtons () ;

const wao = document.querySelector ( "#saveChanges" ) as HTMLButtonElement ;
wao.onclick = function (event) {
    dayTipClickedHandler.sendChanges () ; console.log ( event) ; }

if ( userData.userID != -1 )
{ 
    tableActionsRadioButtons.initActionButtonsPanel () ;
    tableActionsRadioButtons.initActionDescription () ;
    await buildMembersTable () ;
}