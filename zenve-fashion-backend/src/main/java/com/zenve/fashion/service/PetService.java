package com.zenve.fashion.service;




import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.zenve.fashion.dto.PetRequest;
import com.zenve.fashion.dto.PetResponse;
import com.zenve.fashion.entity.Pet;
import com.zenve.fashion.entity.User;
import com.zenve.fashion.repository.PetRepository;
import com.zenve.fashion.repository.UserRepository;

@Service
public class PetService {

    private final PetRepository petRepository;
    private final UserRepository userRepository;

    public PetService(PetRepository petRepository,
                      UserRepository userRepository) {
        this.petRepository = petRepository;
        this.userRepository = userRepository;
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    private PetResponse toResponse(Pet pet) {

        PetResponse response = new PetResponse();

        response.setPetId(pet.getPetId());
        response.setPetName(pet.getPetName());
        response.setPetType(pet.getPetType());
        response.setGender(pet.getGender());
        response.setSize(pet.getSize());
        response.setChestSizeCm(pet.getChestSizeCm());
        response.setCreatedAt(pet.getCreatedAt());
        response.setUpdatedAt(pet.getUpdatedAt());

        return response;
    }

    private BigDecimal getChestSize(PetRequest request) {

        if (request.getChestSizeCm() != null) {
            return request.getChestSizeCm();
        }

        if (request.getSize() != null) {
            return BigDecimal.valueOf(
                    request.getSize().getChestSizeCm()
            );
        }

        return null;
    }

    @Transactional
    public PetResponse create(String email, PetRequest request) {

        User user = getUser(email);

        Pet pet = new Pet();

        pet.setUser(user);
        pet.setPetName(request.getPetName());
        pet.setPetType(request.getPetType());
        pet.setGender(request.getGender());
        pet.setSize(request.getSize());
        pet.setChestSizeCm(getChestSize(request));

        return toResponse(petRepository.save(pet));
    }

    @Transactional(readOnly = true)
    public List<PetResponse> getAll(String email) {

        User user = getUser(email);

        return petRepository
                .findByUserUserId(user.getUserId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public PetResponse getOne(String email, Long petId) {

        User user = getUser(email);

        Pet pet = petRepository
                .findByPetIdAndUserUserId(
                        petId, user.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("Pet not found"));

        return toResponse(pet);
    }

    @Transactional
    public PetResponse update(String email,
                              Long petId,
                              PetRequest request) {

        User user = getUser(email);

        Pet pet = petRepository
                .findByPetIdAndUserUserId(
                        petId, user.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("Pet not found"));

        pet.setPetName(request.getPetName());
        pet.setPetType(request.getPetType());
        pet.setGender(request.getGender());
        pet.setSize(request.getSize());
        pet.setChestSizeCm(getChestSize(request));

        return toResponse(petRepository.save(pet));
    }

    @Transactional
    public void delete(String email, Long petId) {

        User user = getUser(email);

        Pet pet = petRepository
                .findByPetIdAndUserUserId(
                        petId, user.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("Pet not found"));

        petRepository.delete(pet);
    }
}
