import _ from "underscore";
import * as provinceData from "../data/province_data.json"
import * as cityData from "../data/city_data.json"


const LocationService = {
    getProvinces: async (
    ) => {
        const provinces = (<any>provinceData).data;
        return provinces;

    },
    getProvinceById: async (
        code: string
    ) => {
        const provinces = (<any>provinceData).data;
        const province = _.where(provinces, { Code: parseInt(code) });
        return province;
    },
    getCities: async (
        parentCode?: string
    ) => {
        let cities = (<any>cityData).data;
        if(parentCode){
             cities = _.where(cities, { Parent: parseInt(parentCode) });
        }
        return cities;
    },
    getCityById: async (
        code: string
    ) => {
        const cities = (<any>cityData).data;
        const city = _.where(cities, { Code: parseInt(code) });
        return city
    },
}

export { LocationService }