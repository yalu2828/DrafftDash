// package com.example.demo.exception;

// public class BusinessValidationException extends Exception{
//     public BusinessValidationException (String msg)
//     {
//         super(msg);
//     }
    
// }
package com.example.demo.exception;

public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}