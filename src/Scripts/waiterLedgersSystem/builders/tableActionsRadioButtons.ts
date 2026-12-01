import { buildActionButtonsPanel, type ActionRadioGroupSettings } from "../../radioButtonsGroupSystem/actionsRadioButtonsHelper";
import { RadioButtonsGroup } from "../../radioButtonsGroupSystem/radioButtonsGroup";
import { TableActionMode } from "../models";
import { currentActionMode, setCurrentActionMode } from "../waiterLedgersSystem";
import { instantiateTemplate } from "../../templateHandler"
import { sectionsHTML } from "../../contentGenerator";

export class TableActionsRadioButtons
{
    public actionLabelHTML : HTMLElement = document.createElement ( 'actionLabel' ) ;
    public descriptionLabelHTML : HTMLElement = document.createElement ( 'descriptionLabel' ) ;

    public initActionButtonsPanel (
        container: HTMLElement | null = document.getElementById("tipsTableContainer")
    ): HTMLElement | null
    {
        if ( !container ) { return null ; }

        const actions = new RadioButtonsGroup<TableActionMode>(
            ACTION_SETTINGS.map(e => ({
                label: `${e.label1} ${e.label2}`,
                value: e.enumMember
            })),
            TableActionMode.ConfirmPayment
        );

        actions.onChange((selected) => { this.triggerModeChanges ( selected ) ; } ) ;

        const panel = buildActionButtonsPanel(actions, ACTION_SETTINGS);
        container.appendChild(panel);

        return panel;
    }

    public async initActionDescription (
    container: HTMLElement | null = document.getElementById("tipsTableContainer")
    ): Promise<HTMLElement | null>
    {
        if ( !container ) { return null ; }

        const descriptionBoxTEMPLATE = sectionsHTML.getChildTemplate ( "tableActionDescription" ) ;
        const descriptionBoxHTML = instantiateTemplate ( descriptionBoxTEMPLATE ) ;

        this.actionLabelHTML = descriptionBoxHTML.querySelector < HTMLElement > ( "#actionLabel" )! ;
        this.descriptionLabelHTML = descriptionBoxHTML.querySelector < HTMLElement > ( "#descriptionLabel" )! ;

        this.updateTableActionDescription () ;

        container.appendChild ( descriptionBoxHTML ) ;

        return descriptionBoxHTML ;
    }

    

    public updateTableActionDescription () : void
    {
        switch ( currentActionMode )
        {
            case TableActionMode.ConfirmPayment :
                this.actionLabelHTML.textContent = "Confirmar pago" ;
                this.descriptionLabelHTML.textContent = "Pulsa en una casilla para marcarla como pagada" ;
                break ;

            case TableActionMode.PayDebt :
                this.actionLabelHTML.textContent = "Pagar Deuda" ;
                this.descriptionLabelHTML.textContent = "Pulsa en el nombre del mesero para registrar cuánto te ha pagado. Se rellenarán automáticamente las casillas con deuda." ;
                break ;

            case TableActionMode.ModifyAmount :
                this.actionLabelHTML.textContent = "Indefinido" ;
                this.descriptionLabelHTML.textContent = "Texto de prueba" ;
                break ;

            case TableActionMode.MarkDayOff :
                this.actionLabelHTML.textContent = "Indefinido" ;
                this.descriptionLabelHTML.textContent = "Texto de prueba" ;
                break ;
        }
    }

    private triggerModeChanges ( selected : TableActionMode )
    {
        setCurrentActionMode(selected);
        this.updateTableActionDescription () ;
    }
}


const ACTION_SETTINGS: ActionRadioGroupSettings<TableActionMode>[] = [
    {
        enumMember: TableActionMode.ConfirmPayment,
        iconClass: "bi-check-square-fill",
        label1: "Confirmar",
        label2: "pago"
    },
    /*
    {
        enumMember: TableActionMode.ModifyAmount,
        iconClass: "bi-wrench",
        label1: "Modificar",
        label2: "monto"
    },
    {
        enumMember: TableActionMode.MarkDayOff,
        iconClass: "bi-ban",
        label1: "Marcar",
        label2: "descanso"
    },
    */
    {
        enumMember: TableActionMode.PayDebt,
        iconClass: "bi-card-checklist",
        label1: "Pagar",
        label2: "deuda"
    }
];


