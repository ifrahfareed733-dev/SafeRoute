from fastapi import FastAPI,HTTPException
from  pydantic import Field,BaseModel,StringConstraints, field_validator
from datetime import date
from typing import Annotated
import json
app = FastAPI()
class SafetyReport(BaseModel):
    location :Annotated[str, StringConstraints(
        strip_whitespace = True,
        min_length = 3)]
    category :  Annotated[str, StringConstraints(
    strip_whitespace=True,
    min_length=1
)]
    description : Annotated[str,StringConstraints(
        strip_whitespace = True,
        min_length = 10
    )]
    submit_date : date 
    @field_validator("submit_date")
    @classmethod
    def validate_date(cls, value):
        if value > date.today():
            raise ValueError("Future date is not allowed.")
        return value
    @field_validator("category")
    @classmethod
    def validate_categories(cls,cat_value):
        category = cat_value.lower()
        if category != "harassment" and  category!= "theft" and category != "poor lighting" and category != "unsafe roads" and category != "other":
            raise ValueError("Invalid data")
        return category

@app.post("/reports",status_code = 201)
def reports_data(report :SafetyReport):
    data_report = report.model_dump(mode = "json")
    try:
        with open("reports.json","r") as file:
            report_file = json.load(file)
            
    except FileNotFoundError:
        report_file = [ ]
    except PermissionError:
        raise HTTPException(
        status_code = 500,
        detail = "File cannoit be accessed.")
    except json.JSONDecodeError:
        raise HTTPException(
            status_code = 500,
            detail = "File is empty or corrupted")
    except OSError:
        raise HTTPException(
            status_code = 500,
            detail = "OS Error.")
    report_id = len(report_file) + 1
    data_report["report_id"] = report_id
    report_file.append(data_report)
    try:
        with open("reports.json","w") as file:
            json.dump(report_file,file,indent = 4)
    except PermissionError:
        raise HTTPException(
        status_code = 500,
        detail = "File cannoit be accessed.")
    except OSError:
        raise HTTPException(
                status_code = 500,
                detail = "OS Error.")


    return data_report

