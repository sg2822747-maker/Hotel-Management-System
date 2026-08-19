package com.hotel;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@SpringBootApplication
@RestController
@CrossOrigin
@RequestMapping("/api")
public class HotelApplication {

    private List<Guest> guests = new ArrayList<>();

    public static void main(String[] args) {
        SpringApplication.run(HotelApplication.class, args);
    }

    @PostMapping("/guests")
    public String addGuest(@RequestBody Guest guest) {
        guests.add(guest);
        return "Guest Added Successfully!";
    }

    @GetMapping("/guests")
    public List<Guest> getGuests() {
        return guests;
    }

    static class Guest {

        public String name;
        public String room;
        public String phone;

        public Guest() {
        }

        public Guest(String name, String room, String phone) {
            this.name = name;
            this.room = room;
            this.phone = phone;
        }
    }
}