package com.zenve.fashion.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.zenve.fashion.dto.AddressRequest;
import com.zenve.fashion.entity.Address;
import com.zenve.fashion.entity.User;
import com.zenve.fashion.repository.AddressRepository;
import com.zenve.fashion.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AddressService {

    private final AddressRepository addressRepository;
    private final UserRepository userRepository;

    @Transactional
    public Address addAddress(
            Long userId,
            AddressRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        long count =
                addressRepository.countByUserUserId(userId);

        if (count >= 5) {
            throw new RuntimeException(
                    "Maximum 5 addresses allowed");
        }

        Address address = new Address();

        address.setUser(user);
        address.setFullName(request.getFullName());
        address.setPhone(request.getPhone());

        address.setAddressLine1(
                request.getAddressLine1());

        address.setAddressLine2(
                request.getAddressLine2());

        address.setPincode(request.getPincode());
        address.setCity(request.getCity());
        address.setState(request.getState());

        address.setAddressType(
                request.getAddressType().name());

        if (count == 0) {

            address.setDefault(true);

        } else if (Boolean.TRUE.equals(request.getIsDefault())) {

            clearDefaultAddresses(userId);

            address.setDefault(true);

        } else {

            address.setDefault(false);
        }

        return addressRepository.save(address);
    }


    public List<Address> getAddresses(Long userId) {

        return addressRepository.findByUserUserId(userId);
    }


    public Address getDefaultAddress(Long userId) {

        return addressRepository
                .findByUserUserIdAndIsDefaultTrue(userId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Default address not found"));
    }


    @Transactional
    public Address updateAddress(
            Long userId,
            Long addressId,
            AddressRequest request) {

        Address address = getAddress(userId, addressId);

        address.setFullName(request.getFullName());
        address.setPhone(request.getPhone());

        address.setAddressLine1(
                request.getAddressLine1());

        address.setAddressLine2(
                request.getAddressLine2());

        address.setPincode(request.getPincode());
        address.setCity(request.getCity());
        address.setState(request.getState());

        address.setAddressType(
                request.getAddressType().name());

        if (Boolean.TRUE.equals(request.getIsDefault())) {

            clearDefaultAddresses(userId);

            address.setDefault(true);
        }

        return addressRepository.save(address);
    }


    @Transactional
    public void deleteAddress(
            Long userId,
            Long addressId) {

        Address address = getAddress(userId, addressId);

        boolean wasDefault = address.isDefault();

        addressRepository.delete(address);

        if (wasDefault) {

            List<Address> addresses =
                    addressRepository.findByUserUserId(userId);

            if (!addresses.isEmpty()) {

                Address newDefault = addresses.get(0);

                newDefault.setDefault(true);

                addressRepository.save(newDefault);
            }
        }
    }


    @Transactional
    public void setDefault(
            Long userId,
            Long addressId) {

        Address address = getAddress(userId, addressId);

        clearDefaultAddresses(userId);

        address.setDefault(true);

        addressRepository.save(address);
    }


    public Address getAddress(
            Long userId,
            Long addressId) {

        return addressRepository
                .findByAddressIdAndUserUserId(
                        addressId,
                        userId)
                .orElseThrow(() ->
                        new RuntimeException("Address not found"));
    }


    private void clearDefaultAddresses(Long userId) {

        addressRepository.findByUserUserId(userId)
                .forEach(address ->
                        address.setDefault(false));
    }

}