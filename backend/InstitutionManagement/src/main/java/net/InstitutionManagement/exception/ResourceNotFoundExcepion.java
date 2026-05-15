package net.InstitutionManagement.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(value = HttpStatus.NOT_FOUND)
public class ResourceNotFoundExcepion  extends  RuntimeException{
    public ResourceNotFoundExcepion(String message) {
        super(message);
    }
}
