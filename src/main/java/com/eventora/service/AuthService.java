
package com.eventora.service;

import com.eventora.dto.AuthResponse;
import com.eventora.dto.LoginRequest;
import com.eventora.dto.RegisterRequest;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}
