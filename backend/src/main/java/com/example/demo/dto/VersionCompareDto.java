// package com.example.demo.dto;

// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class VersionCompareDto {
//     private VersionRequestDto versionA;
//     private VersionRequestDto versionB;
//     private int wordCountA;
//     private int wordCountB;
//     private int wordCountDelta;
//     private double changePercentage;
    
// }
    
package com.example.demo.dto;

public class VersionCompareDto {
    private VersionResponseDto versionA;
    private VersionResponseDto versionB;
    private int wordCountA;
    private int wordCountB;
    private int wordCountDelta;
    private double changePercentage;

    public VersionCompareDto() {}

    public VersionCompareDto(VersionResponseDto versionA, VersionResponseDto versionB, int wordCountA, int wordCountB, int wordCountDelta, double changePercentage) {
        this.versionA = versionA;
        this.versionB = versionB;
        this.wordCountA = wordCountA;
        this.wordCountB = wordCountB;
        this.wordCountDelta = wordCountDelta;
        this.changePercentage = changePercentage;
    }

    public VersionResponseDto getVersionA() { return versionA; }
    public void setVersionA(VersionResponseDto versionA) { this.versionA = versionA; }
    public VersionResponseDto getVersionB() { return versionB; }
    public void setVersionB(VersionResponseDto versionB) { this.versionB = versionB; }
    public int getWordCountA() { return wordCountA; }
    public void setWordCountA(int wordCountA) { this.wordCountA = wordCountA; }
    public int getWordCountB() { return wordCountB; }
    public void setWordCountB(int wordCountB) { this.wordCountB = wordCountB; }
    public int getWordCountDelta() { return wordCountDelta; }
    public void setWordCountDelta(int wordCountDelta) { this.wordCountDelta = wordCountDelta; }
    public double getChangePercentage() { return changePercentage; }
    public void setChangePercentage(double changePercentage) { this.changePercentage = changePercentage; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private VersionResponseDto versionA;
        private VersionResponseDto versionB;
        private int wordCountA;
        private int wordCountB;
        private int wordCountDelta;
        private double changePercentage;

        public Builder versionA(VersionResponseDto versionA) { this.versionA = versionA; return this; }
        public Builder versionB(VersionResponseDto versionB) { this.versionB = versionB; return this; }
        public Builder wordCountA(int wordCountA) { this.wordCountA = wordCountA; return this; }
        public Builder wordCountB(int wordCountB) { this.wordCountB = wordCountB; return this; }
        public Builder wordCountDelta(int wordCountDelta) { this.wordCountDelta = wordCountDelta; return this; }
        public Builder changePercentage(double changePercentage) { this.changePercentage = changePercentage; return this; }

        public VersionCompareDto build() {
            return new VersionCompareDto(versionA, versionB, wordCountA, wordCountB, wordCountDelta, changePercentage);
        }
    }
}