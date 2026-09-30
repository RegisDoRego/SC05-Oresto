import CoreDatamapper from "./coreDataMapper";
import { City as ICity } from "../../types";

class City extends CoreDatamapper<ICity> {
  tableName = "city";
  defaultOrderBy = "name";
}

export default City;
