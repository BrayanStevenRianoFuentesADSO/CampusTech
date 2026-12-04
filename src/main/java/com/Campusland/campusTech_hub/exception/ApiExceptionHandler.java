package com.Campusland.campusTech_hub.exception;

import com.Campusland.campusTech_hub.dto.ApiErrorResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import org.springframework.security.access.AccessDeniedException;
import java.time.Instant;
import java.util.stream.Collectors;

@RestControllerAdvice
public class ApiExceptionHandler {

    private ResponseEntity<ApiErrorResponse> buildResponse(HttpStatus status, String message, HttpServletRequest request){
ApiErrorResponse response= new ApiErrorResponse(Instant.now(),
        status.value(),
        status.getReasonPhrase(),
        message,
        request.getRequestURI());

return ResponseEntity.status(status).body(response);
    }

    @ExceptionHandler(BusinessRuleException.class)
    public ResponseEntity<ApiErrorResponse> handleBusinessRuleException(BusinessRuleException exception, HttpServletRequest request){
        return  buildResponse(HttpStatus.CONFLICT, exception.getMessage(),request);
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleResourceNotFoundException(ResourceNotFoundException exception, HttpServletRequest request){
        return buildResponse(HttpStatus.NOT_FOUND,exception.getMessage(),request);

    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiErrorResponse> handleValidationException(MethodArgumentNotValidException exception
            ,HttpServletRequest request){

        String message=exception.getBindingResult()
                .getFieldErrors()
                .stream()
                .map(error->error.getField()+" : "+error.getDefaultMessage())
                .collect(Collectors.joining(", "));

        return buildResponse(HttpStatus.BAD_REQUEST,message,request);
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ApiErrorResponse> handleBadCredentialsException(BadCredentialsException exception
            ,HttpServletRequest request){
        return buildResponse(HttpStatus.UNAUTHORIZED,
                "Credenciales incorrectas", request);
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ApiErrorResponse> handleAccessDeniedException(AccessDeniedException exception,
                                                                        HttpServletRequest request){
        return buildResponse(HttpStatus.FORBIDDEN,
                "No tiene permisos para realizar esta acción", request);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiErrorResponse> handleGenericException(Exception exception, HttpServletRequest request){
        return buildResponse(HttpStatus.INTERNAL_SERVER_ERROR,
                "Ha ocurrido un error interno del servidor", request);
    }

    @ExceptionHandler(IllegalArgumentException.class)
            public ResponseEntity<ApiErrorResponse> handleIllegalArgumentException(IllegalArgumentException exception,HttpServletRequest request){
        return buildResponse(HttpStatus.BAD_REQUEST,exception.getMessage(),request);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiErrorResponse> handleConstraintViolationException(ConstraintViolationException exception,HttpServletRequest request){
        return buildResponse(HttpStatus.BAD_REQUEST,"Uno o más datos no cumplen las restricciones",request);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiErrorResponse> handleHttpMessageNotReadableException(HttpMessageNotReadableException exception,HttpServletRequest request){
        return buildResponse(HttpStatus.BAD_REQUEST,"El cuerpo de la solicitud contiene datos inválidos",request);
    }

}
