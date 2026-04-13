import { CallsModel } from "./call.model";

export class CallsArray {
    CallsModel: CallsModel = new CallsModel()

    constructor(obj:CallsModel){
        this.CallsModel = obj
    }
}