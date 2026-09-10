// package com.example.demo.dto;

// import com.example.demo.entity.MemberRole;

// import jakarta.validation.constraints.NotNull;
// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class MemberInviteDto {
//     @NotNull
//     private Long userId;
//     @NotNull
//     private MemberRole memberRole;
    
// }
package com.example.demo.dto;

import com.example.demo.entity.MemberRole;
import jakarta.validation.constraints.NotNull;

public class MemberInviteDto {
    @NotNull(message = "User ID is required")
    private Long userId;

    @NotNull(message = "Member role is required")
    private MemberRole memberRole;

    public MemberInviteDto() {}

    public MemberInviteDto(Long userId, MemberRole memberRole) {
        this.userId = userId;
        this.memberRole = memberRole;
    }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public MemberRole getMemberRole() { return memberRole; }
    public void setMemberRole(MemberRole memberRole) { this.memberRole = memberRole; }
    public void setMemberRole(String roleStr) {
        if (roleStr != null) {
            try {
                this.memberRole = MemberRole.valueOf(roleStr.toUpperCase());
            } catch (Exception e) {
                this.memberRole = MemberRole.CREATOR;
            }
        }
    }
}