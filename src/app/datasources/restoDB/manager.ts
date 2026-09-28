import CoreDatamapper from "./coreDataMapper";
import { Manager as IManager } from "../../types";

class Manager extends CoreDatamapper<IManager> {
  tableName = "manager";
}

export default Manager;
