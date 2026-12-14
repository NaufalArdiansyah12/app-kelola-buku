<?php

namespace Tests\Feature\Auth;

use Tests\LibraryTestCase;

class RegistrationTest extends LibraryTestCase
{
    public function test_starter_account_endpoint_is_unavailable(): void
    {
        $this->post('/register')->assertNotFound();
        $this->actingAs($this->admin)->post('/register')->assertNotFound();
    }
}
