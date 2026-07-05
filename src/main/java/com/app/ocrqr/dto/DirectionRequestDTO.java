package com.app.ocrqr.dto;

public class DirectionRequestDTO{
    private String seed;
    private int steps;
    private String direction; // LEFT / RIGHT / UP / DOWN

    public DirectionRequestDTO() {}

    public DirectionRequestDTO(String seed, int steps, String direction) {
        this.seed = seed;
        this.steps = steps;
        this.direction = direction;
    }

    public String getSeed() { return seed; }
    public void setSeed(String seed) { this.seed = seed; }

    public int getSteps() { return steps; }
    public void setSteps(int steps) { this.steps = steps; }

    public String getDirection() { return direction; }
    public void setDirection(String direction) { this.direction = direction; }
}