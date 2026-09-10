// package com.example.demo.exception;

// public class BusinessValidationException extends Exception{
//     public BusinessValidationException (String msg)
//     {
//         super(msg);
//     }
    
// }
package com.example.demo.exception;

public class BusinessValidationException extends RuntimeException {
    public BusinessValidationException(String message) {
        super(message);
    }
}